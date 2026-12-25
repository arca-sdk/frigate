"""Tests for app sign-in: tokens, refresh, signed-in apps and /info."""

import os
from datetime import datetime, timedelta
from unittest.mock import MagicMock, patch

from frigate.api.app_session_store import (
    ROTATION_GRACE,
    SESSION_IDLE_TIMEOUT,
    app_sessions,
)
from frigate.api.auth import hash_password
from frigate.const import API_MIN_VERSION, API_VERSION, JWT_SECRET_ENV_VAR
from frigate.models import AppSession, User
from frigate.test.http_api.base_http_test import AuthTestClient, BaseTestHttp

PASSWORD = "correct-horse-battery"


@patch.dict(os.environ, {JWT_SECRET_ENV_VAR: "test-secret"})
class TestAppAuth(BaseTestHttp):
    def setUp(self):
        super().setUp([AppSession, User])
        self.minimal_config["auth"] = {
            "roles": {"garage": ["front_door"]},
            "hash_iterations": 10,
        }
        self.app = super().create_app(enforce_default_admin=True)
        # user and role changes announce themselves to other processes
        self.app.config_publisher = MagicMock()
        self.client = AuthTestClient(self.app)
        self._add_user("bob", "viewer")
        self._add_user("alice", "admin")

    def tearDown(self):
        app_sessions.forget_cached()
        AppSession.delete().execute()
        User.delete().execute()
        super().tearDown()

    def _add_user(self, username: str, role: str):
        User.insert(
            username=username,
            password_hash=hash_password(PASSWORD, iterations=10),
            role=role,
            notification_tokens=[],
        ).execute()

    def _sign_in(self, user="bob", password=PASSWORD, device="Pixel"):
        return self.client.post(
            "/auth/token",
            json={"user": user, "password": password, "device_name": device},
        )

    def _refresh(self, refresh_token: str):
        return self.client.post(
            "/auth/token/refresh", json={"refresh_token": refresh_token}
        )

    def _auth(self, access_token: str, cookie: bool = False):
        """Call /auth as nginx does for a request carrying the token."""
        headers = {"x-server-port": "8971"}
        if cookie:
            self.client.cookies.set("frigate_token", access_token)
        else:
            headers["authorization"] = f"Bearer {access_token}"
        try:
            return self.client.get("/auth", headers=headers)
        finally:
            self.client.cookies.clear()

    def _sessions(self, user: str, role: str, access_token: str | None = None):
        headers = {"remote-user": user, "remote-role": role}
        if access_token is not None:
            headers["authorization"] = f"Bearer {access_token}"
        return self.client.get("/auth/sessions", headers=headers)

    def _age_session(self, session_id: str, **fields):
        AppSession.update(fields).where(AppSession.id == session_id).execute()

    def test_info_reports_api_versions_and_auth(self):
        resp = self.client.get("/info", headers={"remote-user": "", "remote-role": ""})

        self.assertEqual(resp.status_code, 200)
        self.assertEqual(
            resp.json(),
            {
                "api_version": API_VERSION,
                "api_min_version": API_MIN_VERSION,
                "auth_enabled": True,
            },
        )

    def test_sign_in_returns_tokens_that_pass_auth(self):
        resp = self._sign_in()

        self.assertEqual(resp.status_code, 200)
        body = resp.json()
        self.assertEqual(body["token_type"], "Bearer")
        self.assertEqual(body["user"], "bob")
        self.assertEqual(body["role"], "viewer")
        self.assertEqual(resp.headers["cache-control"], "no-store")

        auth = self._auth(body["access_token"])
        self.assertEqual(auth.status_code, 202)
        self.assertEqual(auth.headers["remote-user"], "bob")
        self.assertEqual(auth.headers["remote-role"], "viewer")

    def test_refresh_token_is_stored_only_as_a_digest(self):
        body = self._sign_in().json()

        session = AppSession.get_by_id(body["session_id"])
        self.assertNotIn(
            body["refresh_token"].split(".")[1], session.refresh_token_hash
        )
        self.assertEqual(session.name, "Pixel")

    def test_wrong_password_starts_no_session(self):
        resp = self._sign_in(password="wrong")

        self.assertEqual(resp.status_code, 401)
        self.assertEqual(AppSession.select().count(), 0)

    def test_unknown_user_is_refused(self):
        self.assertEqual(self._sign_in(user="ghost").status_code, 401)

    def test_refresh_replaces_the_refresh_token(self):
        first = self._sign_in().json()

        second = self._refresh(first["refresh_token"])

        self.assertEqual(second.status_code, 200)
        body = second.json()
        self.assertNotEqual(body["refresh_token"], first["refresh_token"])
        self.assertEqual(body["session_id"], first["session_id"])
        self.assertEqual(self._auth(body["access_token"]).status_code, 202)
        self.assertEqual(self._refresh(body["refresh_token"]).status_code, 200)

    def test_retry_with_the_replaced_token_inside_the_grace_period(self):
        first = self._sign_in().json()
        lost = self._refresh(first["refresh_token"]).json()

        retry = self._refresh(first["refresh_token"])

        self.assertEqual(retry.status_code, 200)
        # the response the app never received no longer works
        self.assertEqual(self._refresh(lost["refresh_token"]).status_code, 401)
        self.assertEqual(self._refresh(retry.json()["refresh_token"]).status_code, 200)

    def test_replaced_token_after_the_grace_period_signs_the_app_out(self):
        first = self._sign_in().json()
        current = self._refresh(first["refresh_token"]).json()
        self._age_session(
            first["session_id"],
            rotated_at=datetime.now() - ROTATION_GRACE - timedelta(seconds=1),
        )

        with self.assertLogs("frigate.api.app_session_store", level="WARNING"):
            reused = self._refresh(first["refresh_token"])

        self.assertEqual(reused.status_code, 401)
        self.assertEqual(self._refresh(current["refresh_token"]).status_code, 401)
        self.assertEqual(self._auth(current["access_token"]).status_code, 401)

    def test_unused_session_expires(self):
        body = self._sign_in().json()
        self._age_session(
            body["session_id"],
            last_used_at=datetime.now() - SESSION_IDLE_TIMEOUT - timedelta(days=1),
        )

        self.assertEqual(self._refresh(body["refresh_token"]).status_code, 401)
        self.assertEqual(AppSession.select().count(), 0)

    def test_malformed_refresh_tokens_are_refused(self):
        body = self._sign_in().json()
        session_id = body["session_id"]

        for token in ["", "nodot", f"{session_id}.", f"{session_id}.wrong", "x.y"]:
            with self.subTest(token=token):
                self.assertEqual(self._refresh(token).status_code, 401)

        # guesses don't revoke the session
        self.assertEqual(self._refresh(body["refresh_token"]).status_code, 200)

    def test_signing_out_an_app_stops_its_access_token(self):
        body = self._sign_in().json()
        self.assertEqual(self._auth(body["access_token"]).status_code, 202)

        resp = self.client.delete(
            f"/auth/sessions/{body['session_id']}",
            headers={"remote-user": "bob", "remote-role": "viewer"},
        )

        self.assertEqual(resp.status_code, 200)
        self.assertEqual(self._auth(body["access_token"]).status_code, 401)
        self.assertEqual(self._refresh(body["refresh_token"]).status_code, 401)

    def test_users_cannot_sign_out_someone_elses_app(self):
        body = self._sign_in(user="alice").json()

        resp = self.client.delete(
            f"/auth/sessions/{body['session_id']}",
            headers={"remote-user": "bob", "remote-role": "viewer"},
        )

        self.assertEqual(resp.status_code, 404)
        self.assertEqual(self._auth(body["access_token"]).status_code, 202)

    def test_admins_can_sign_out_anyones_app(self):
        body = self._sign_in().json()

        resp = self.client.delete(
            f"/auth/sessions/{body['session_id']}",
            headers={"remote-user": "alice", "remote-role": "admin"},
        )

        self.assertEqual(resp.status_code, 200)
        self.assertEqual(self._auth(body["access_token"]).status_code, 401)

    def test_list_shows_own_apps_and_marks_the_caller(self):
        phone = self._sign_in(device="Phone").json()
        self._sign_in(device="Tablet")
        self._sign_in(user="alice", device="Laptop")

        resp = self._sessions("bob", "viewer", phone["access_token"])

        self.assertEqual(resp.status_code, 200)
        listed = {s["name"]: s["current"] for s in resp.json()}
        self.assertEqual(listed, {"Phone": True, "Tablet": False})

    def test_list_from_a_browser_marks_nothing_current(self):
        self._sign_in()

        resp = self._sessions("bob", "viewer")

        self.assertEqual([s["current"] for s in resp.json()], [False])

    def test_password_change_signs_out_every_app(self):
        body = self._sign_in().json()

        resp = self.client.put(
            "/users/bob/password",
            json={"password": "a-brand-new-password", "old_password": PASSWORD},
            headers={"remote-user": "bob", "remote-role": "viewer"},
        )

        self.assertEqual(resp.status_code, 200)
        self.assertEqual(self._auth(body["access_token"]).status_code, 401)
        self.assertEqual(self._refresh(body["refresh_token"]).status_code, 401)

    def test_password_change_during_sign_in_rejects_old_credentials(self):
        create = app_sessions.create

        def change_password_then_create(username, name):
            User.update(
                password_hash=hash_password("new-password", iterations=10)
            ).where(User.username == username).execute()
            app_sessions.remove_for_user(username)
            return create(username, name)

        with patch.object(app_sessions, "create", change_password_then_create):
            self.assertEqual(self._sign_in().status_code, 401)

        self.assertEqual(AppSession.select().count(), 0)
        self.assertEqual(self._sign_in(password="new-password").status_code, 200)

    def test_startup_password_reset_only_revokes_admin_sessions(self):
        from frigate.app import FrigateApp

        self._add_user("admin", "admin")
        admin = self._sign_in(user="admin").json()
        other = self._sign_in().json()
        self.assertEqual(self._auth(admin["access_token"]).status_code, 202)
        self.app.frigate_config.auth.reset_admin_password = True
        with patch("frigate.app.logger"):
            FrigateApp.init_auth(MagicMock(config=self.app.frigate_config))

        self.assertEqual(self._auth(admin["access_token"]).status_code, 401)
        self.assertEqual(self._refresh(admin["refresh_token"]).status_code, 401)
        self.assertEqual(self._auth(other["access_token"]).status_code, 202)

    def test_deleting_a_user_signs_out_their_apps(self):
        body = self._sign_in().json()

        resp = self.client.delete("/users/bob")

        self.assertEqual(resp.status_code, 200)
        self.assertEqual(self._auth(body["access_token"]).status_code, 401)
        self.assertEqual(AppSession.select().count(), 0)

    def test_role_change_sends_the_app_to_refresh_for_the_new_role(self):
        body = self._sign_in().json()

        resp = self.client.put("/users/bob/role", json={"role": "garage"})

        self.assertEqual(resp.status_code, 200)
        self.assertEqual(self._auth(body["access_token"]).status_code, 401)
        refreshed = self._refresh(body["refresh_token"]).json()
        self.assertEqual(refreshed["role"], "garage")
        self.assertEqual(self._auth(refreshed["access_token"]).status_code, 202)

    def test_app_token_in_a_cookie_is_not_extended(self):
        body = self._sign_in().json()
        # within the refresh window, a browser token would get a new cookie
        self.app.frigate_config.auth.refresh_time = 2 * 3600

        resp = self._auth(body["access_token"], cookie=True)

        self.assertEqual(resp.status_code, 202)
        self.assertNotIn("set-cookie", resp.headers)

    def test_sign_in_is_unavailable_when_auth_is_disabled(self):
        self.app.frigate_config.auth.enabled = False

        self.assertEqual(self._sign_in().status_code, 404)
        self.assertEqual(self._refresh("x.y").status_code, 404)
