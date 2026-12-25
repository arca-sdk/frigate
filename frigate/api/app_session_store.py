"""Storage for app sessions: signed-in apps and their refresh tokens.

An app signs in once with a username and password and receives a refresh
token. It trades that token for short-lived access tokens, and each trade
replaces the refresh token. Only SHA-256 digests of refresh tokens are stored.

Access tokens name their session, so /auth can reject them as soon as the
session is removed. Those lookups are cached briefly because /auth runs for
every request nginx proxies.
"""

import hashlib
import logging
import secrets
import threading
import time
from dataclasses import dataclass
from datetime import datetime, timedelta
from enum import Enum

from peewee import DoesNotExist

from frigate.models import AppSession, User

logger = logging.getLogger(__name__)

# an app that hasn't refreshed its access token in this long must sign in again
SESSION_IDLE_TIMEOUT = timedelta(days=90)

# a replaced refresh token stays usable this long, so an app whose refresh
# response was lost can retry with the token it still holds
ROTATION_GRACE = timedelta(seconds=60)

# how long /auth trusts a session lookup before reading the database again
LOOKUP_CACHE_TTL_S = 10.0


@dataclass(frozen=True)
class ActiveSession:
    """A session as /auth sees it: who holds it and the role they have now."""

    session_id: str
    username: str
    role: str


class RefreshOutcome(Enum):
    rotated = "rotated"
    invalid = "invalid"
    expired = "expired"
    # a replaced token came back after the grace period; the session is revoked
    reused = "reused"


@dataclass(frozen=True)
class RefreshResult:
    outcome: RefreshOutcome
    session: AppSession | None = None
    refresh_token: str | None = None


def _digest(secret: str) -> str:
    return hashlib.sha256(secret.encode("utf-8")).hexdigest()


def _new_refresh_token(session_id: str) -> tuple[str, str]:
    """Return a new refresh token for the session and the digest to store."""
    secret = secrets.token_urlsafe(32)
    return f"{session_id}.{secret}", _digest(secret)


def _split_refresh_token(token: str) -> tuple[str, str] | None:
    session_id, sep, secret = token.partition(".")
    if not sep or not session_id or not secret:
        return None
    return session_id, secret


class AppSessionStore:
    """Creates, rotates and removes app sessions, and caches /auth lookups."""

    def __init__(self) -> None:
        # serializes refreshes so two requests can't both rotate one token
        self._rotate_lock = threading.Lock()
        self._cache_lock = threading.Lock()
        # session id -> (monotonic expiry, session or None when it's gone)
        self._cache: dict[str, tuple[float, ActiveSession | None]] = {}

    def create(self, username: str, name: str) -> tuple[AppSession, str]:
        """Start a session and return it with its first refresh token."""
        session_id = secrets.token_hex(16)
        refresh_token, digest = _new_refresh_token(session_id)
        now = datetime.now()
        session = AppSession.create(
            id=session_id,
            username=username,
            name=name,
            refresh_token_hash=digest,
            created_at=now,
            last_used_at=now,
        )
        return session, refresh_token

    def rotate(self, refresh_token: str) -> RefreshResult:
        """Trade a refresh token for a new one."""
        parts = _split_refresh_token(refresh_token)
        if parts is None:
            return RefreshResult(RefreshOutcome.invalid)

        session_id, secret = parts
        digest = _digest(secret)

        with self._rotate_lock:
            try:
                session: AppSession = AppSession.get_by_id(session_id)
            except DoesNotExist:
                return RefreshResult(RefreshOutcome.invalid)

            now = datetime.now()

            if now - session.last_used_at > SESSION_IDLE_TIMEOUT:
                self.remove(session_id)
                return RefreshResult(RefreshOutcome.expired)

            if secrets.compare_digest(digest, session.refresh_token_hash):
                previous_hash = session.refresh_token_hash
                rotated_at = now
            elif session.previous_refresh_token_hash is not None and (
                secrets.compare_digest(digest, session.previous_refresh_token_hash)
            ):
                if (
                    session.rotated_at is None
                    or now - session.rotated_at > ROTATION_GRACE
                ):
                    logger.warning(
                        "A replaced refresh token for %s was used again, signing out %s",
                        session.username,
                        session.name,
                    )
                    self.remove(session_id)
                    return RefreshResult(RefreshOutcome.reused)

                # a retry inside the grace period: the token issued last time
                # never reached the app, so replace it and keep the window
                previous_hash = session.previous_refresh_token_hash
                rotated_at = session.rotated_at
            else:
                return RefreshResult(RefreshOutcome.invalid)

            new_token, new_digest = _new_refresh_token(session_id)
            AppSession.update(
                {
                    AppSession.refresh_token_hash: new_digest,
                    AppSession.previous_refresh_token_hash: previous_hash,
                    AppSession.rotated_at: rotated_at,
                    AppSession.last_used_at: now,
                }
            ).where(AppSession.id == session_id).execute()
            session.last_used_at = now

        return RefreshResult(RefreshOutcome.rotated, session, new_token)

    def list_for_user(self, username: str) -> list[AppSession]:
        return list(
            AppSession.select()
            .where(AppSession.username == username)
            .order_by(AppSession.last_used_at.desc())
        )

    def get(self, session_id: str) -> AppSession | None:
        try:
            return AppSession.get_by_id(session_id)
        except DoesNotExist:
            return None

    def remove(self, session_id: str) -> None:
        AppSession.delete_by_id(session_id)
        self.forget_cached()

    def remove_for_user(self, username: str) -> int:
        """Sign every app out of a user's account, returning how many."""
        removed = AppSession.delete().where(AppSession.username == username).execute()
        self.forget_cached()
        return removed

    def forget_cached(self) -> None:
        """Make /auth read sessions again, after a session or user changed."""
        with self._cache_lock:
            # Lookups already in progress can only populate the old cache.
            self._cache = {}

    def active(self, session_id: str, roles: set[str]) -> ActiveSession | None:
        """Look up a session for /auth, with the holder's current role.

        A role the config no longer has resolves to viewer, as at sign-in.
        """
        now = time.monotonic()
        with self._cache_lock:
            cache = self._cache
            cached = cache.get(session_id)
            if cached is not None and cached[0] > now:
                return cached[1]

        row = (
            AppSession.select(AppSession.id, AppSession.username, User.role)
            .join(User, on=(AppSession.username == User.username))
            .where(AppSession.id == session_id)
            .tuples()
            .first()
        )

        active = None
        if row is not None:
            _, username, role = row
            active = ActiveSession(
                session_id, username, role if role in roles else "viewer"
            )

        with self._cache_lock:
            cache[session_id] = (now + LOOKUP_CACHE_TTL_S, active)
        return active


app_sessions = AppSessionStore()
