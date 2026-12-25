"""Sign-in for apps that bring their own UI, such as the mobile app.

Browsers served by Frigate keep using the JWT cookie from /login. Apps can't
rely on cookies, so they sign in here once, receive a refresh token, and trade
it for short-lived bearer tokens. Each signed-in app is listed for its user and
can be signed out from anywhere.
"""

import logging
import time

from fastapi import APIRouter, Depends, Request
from fastapi.responses import JSONResponse
from joserfc import jwt
from joserfc.errors import JoseError
from peewee import DoesNotExist

from frigate.api.app_session_store import RefreshOutcome, app_sessions
from frigate.api.auth import (
    allow_any_authenticated,
    allow_public,
    create_encoded_jwt,
    failed_logins,
    get_remote_addr,
    limiter,
    rateLimiter,
    verify_password,
)
from frigate.api.defs.request.app_session_body import (
    AppTokenPasswordBody,
    AppTokenRefreshBody,
)
from frigate.api.defs.response.app_session_response import (
    AppSessionResponse,
    AppTokenResponse,
)
from frigate.api.defs.response.generic_response import GenericResponse
from frigate.api.defs.tags import Tags
from frigate.models import AppSession, User

logger = logging.getLogger(__name__)

router = APIRouter(tags=[Tags.auth])

# short, because media players hold a token for as long as they play
ACCESS_TOKEN_LIFETIME_S = 3600

AUTH_DISABLED_RESPONSE = {"message": "Authentication is disabled"}
SIGN_IN_FAILED_RESPONSE = {"message": "Login failed"}
SIGN_IN_AGAIN_RESPONSE = {"message": "Sign in again"}


def _role_for(request: Request, db_user: User) -> str:
    role = getattr(db_user, "role", "viewer")
    if role not in request.app.frigate_config.auth.roles:
        logger.warning(
            "User %s has an invalid role %s, falling back to 'viewer'",
            db_user.username,
            role,
        )
        return "viewer"
    return role


def _token_response(
    request: Request,
    session: AppSession,
    role: str,
    refresh_token: str,
) -> JSONResponse:
    access_token = create_encoded_jwt(
        session.username,
        role,
        int(time.time()) + ACCESS_TOKEN_LIFETIME_S,
        request.app.jwt_token,
        session_id=session.id,
    )
    body = AppTokenResponse(
        access_token=access_token,
        expires_in=ACCESS_TOKEN_LIFETIME_S,
        refresh_token=refresh_token,
        session_id=session.id,
        user=session.username,
        role=role,
    )
    return JSONResponse(
        content=body.model_dump(), headers={"Cache-Control": "no-store"}
    )


def _current_session_id(request: Request) -> str | None:
    """The session named by the request's bearer token, if it has one."""
    authorization = request.headers.get("authorization", "")
    if not authorization.startswith("Bearer ") or request.app.jwt_token is None:
        return None

    try:
        token = jwt.decode(authorization.removeprefix("Bearer "), request.app.jwt_token)
    except (JoseError, ValueError):
        return None

    session_id = token.claims.get("sid")
    return session_id if isinstance(session_id, str) else None


@router.post(
    "/auth/token",
    response_model=AppTokenResponse,
    dependencies=[Depends(allow_public())],
    summary="Sign in an app",
    description=(
        "Signs in an app with a username and password and starts a session "
        "for it. Returns a short-lived access token to send as "
        "`Authorization: Bearer <token>`, and a refresh token for "
        "`/auth/token/refresh`. Store the refresh token securely; it keeps "
        "the app signed in until it is unused for 90 days, the session is "
        "removed, or the user's password changes."
    ),
    responses={
        401: {"description": "Wrong username or password"},
        404: {"description": "Authentication is disabled"},
    },
)
@limiter.limit(limit_value=rateLimiter.get_limit)
def app_sign_in(request: Request, body: AppTokenPasswordBody):
    if not request.app.frigate_config.auth.enabled:
        return JSONResponse(content=AUTH_DISABLED_RESPONSE, status_code=404)

    remote_addr = get_remote_addr(request)

    try:
        db_user: User = User.get_by_id(body.user)
    except DoesNotExist:
        logger.warning(
            "App sign-in failed for unknown user '%s' from %s", body.user, remote_addr
        )
        failed_logins.record(body.user, time.time())
        return JSONResponse(content=SIGN_IN_FAILED_RESPONSE, status_code=401)

    if not verify_password(body.password, db_user.password_hash):
        logger.warning(
            "App sign-in failed for user '%s' (invalid password) from %s",
            body.user,
            remote_addr,
        )
        failed_logins.record(body.user, time.time(), known=True)
        return JSONResponse(content=SIGN_IN_FAILED_RESPONSE, status_code=401)

    session, refresh_token = app_sessions.create(
        db_user.username, body.device_name.strip() or "App"
    )
    # A password change or deletion may have revoked sessions between
    # verification and the insert. Later revocations include this row.
    current = User.get_or_none(User.username == db_user.username)
    if current is None or current.password_hash != db_user.password_hash:
        app_sessions.remove(session.id)
        return JSONResponse(content=SIGN_IN_FAILED_RESPONSE, status_code=401)

    role = _role_for(request, current)
    logger.info("%s signed in to an app on %s", db_user.username, session.name)

    # as with /login, the first admin sign-in retires the first-time help
    if role == "admin":
        request.app.frigate_config.auth.admin_first_time_login = False

    return _token_response(request, session, role, refresh_token)


@router.post(
    "/auth/token/refresh",
    response_model=AppTokenResponse,
    dependencies=[Depends(allow_public())],
    summary="Refresh an app's access token",
    description=(
        "Trades a refresh token for a new access token and a new refresh "
        "token, which replaces the old one. Send one refresh at a time: a "
        "replaced refresh token is accepted again only for a minute, and "
        "after that using it signs the app out."
    ),
    responses={
        401: {"description": "The app has to sign in again"},
        404: {"description": "Authentication is disabled"},
    },
)
def app_refresh(request: Request, body: AppTokenRefreshBody):
    if not request.app.frigate_config.auth.enabled:
        return JSONResponse(content=AUTH_DISABLED_RESPONSE, status_code=404)

    result = app_sessions.rotate(body.refresh_token)
    if result.outcome is not RefreshOutcome.rotated:
        logger.debug("App refresh rejected: %s", result.outcome.value)
        return JSONResponse(content=SIGN_IN_AGAIN_RESPONSE, status_code=401)

    session = result.session
    try:
        db_user: User = User.get_by_id(session.username)
    except DoesNotExist:
        app_sessions.remove(session.id)
        return JSONResponse(content=SIGN_IN_AGAIN_RESPONSE, status_code=401)

    return _token_response(
        request, session, _role_for(request, db_user), result.refresh_token
    )


@router.get(
    "/auth/sessions",
    response_model=list[AppSessionResponse],
    dependencies=[Depends(allow_any_authenticated())],
    summary="List signed-in apps",
    description="Lists the apps signed in to the current user's account.",
)
def list_app_sessions(request: Request):
    username = request.headers.get("remote-user", "")
    current = _current_session_id(request)

    return [
        AppSessionResponse(
            id=session.id,
            name=session.name,
            created_at=session.created_at.timestamp(),
            last_used_at=session.last_used_at.timestamp(),
            current=session.id == current,
        )
        for session in app_sessions.list_for_user(username)
    ]


@router.delete(
    "/auth/sessions/{session_id}",
    response_model=GenericResponse,
    dependencies=[Depends(allow_any_authenticated())],
    summary="Sign out an app",
    description=(
        "Signs out a signed-in app. Its tokens stop working at once. Users can "
        "sign out their own apps; admins can sign out anyone's."
    ),
    responses={404: {"description": "No such app session"}},
)
def remove_app_session(request: Request, session_id: str):
    username = request.headers.get("remote-user")
    role = request.headers.get("remote-role")

    session = app_sessions.get(session_id)
    # someone else's session reads as missing, so ids can't be probed
    if session is None or (role != "admin" and session.username != username):
        return JSONResponse(
            content={"success": False, "message": "App session not found"},
            status_code=404,
        )

    app_sessions.remove(session_id)
    logger.info("Signed out %s's app on %s", session.username, session.name)
    return JSONResponse(content={"success": True, "message": "Signed out"})
