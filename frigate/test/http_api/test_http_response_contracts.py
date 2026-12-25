"""Check that endpoints apps rely on return what their response models declare.

Handlers that return JSONResponse skip FastAPI's response validation, so a
response model can drift from the real output without anything failing. The
OpenAPI spec, and the TypeScript contracts generated from it, would then lie to
every app. These tests validate real responses against the declared models in
strict mode, and fail when a response carries keys the model doesn't declare.
"""

import os
import time
from typing import Any
from unittest.mock import patch

from httpx import Response
from pydantic import BaseModel, TypeAdapter

from frigate.api.auth import hash_password
from frigate.api.defs.response.app_session_response import (
    AppSessionResponse,
    AppTokenResponse,
    ProfileResponse,
    ServerInfoResponse,
)
from frigate.api.defs.response.review_response import (
    ReviewData,
    ReviewSegmentResponse,
    ReviewSegmentWithStatusResponse,
)
from frigate.const import JWT_SECRET_ENV_VAR
from frigate.models import (
    AppSession,
    Event,
    Recordings,
    ReviewSegment,
    User,
    UserReviewStatus,
)
from frigate.review.maintainer import PendingReviewSegment
from frigate.review.types import SeverityEnum
from frigate.test.http_api.base_http_test import AuthTestClient, BaseTestHttp


def assert_matches(
    test: BaseTestHttp, model: Any, response: Response, *, many: bool = False
) -> None:
    """Validate a response strictly and reject keys the model doesn't know."""
    test.assertEqual(response.status_code, 200, response.text)
    adapter = TypeAdapter(list[model] if many else model)
    adapter.validate_json(response.content, strict=True)

    payload = response.json()
    for item in payload if many else [payload]:
        assert_no_undeclared_keys(test, model, item)


def assert_no_undeclared_keys(test: BaseTestHttp, model: Any, item: Any) -> None:
    if not (isinstance(model, type) and issubclass(model, BaseModel)):
        return
    test.assertLessEqual(
        set(item), set(model.model_fields), f"{model.__name__} is missing keys"
    )
    for name, field in model.model_fields.items():
        annotation = field.annotation
        value = item.get(name)
        if isinstance(value, dict) and annotation is not None:
            nested = next(
                (
                    arg
                    for arg in (*getattr(annotation, "__args__", ()), annotation)
                    if isinstance(arg, type) and issubclass(arg, BaseModel)
                ),
                None,
            )
            if nested is not None:
                assert_no_undeclared_keys(test, nested, value)


@patch.dict(os.environ, {JWT_SECRET_ENV_VAR: "test-secret"})
class TestResponseContracts(BaseTestHttp):
    def setUp(self):
        super().setUp(
            [AppSession, Event, Recordings, ReviewSegment, User, UserReviewStatus]
        )
        self.app = super().create_app()
        self.client = AuthTestClient(self.app)

    def _save_review(self, ended: bool, severity=SeverityEnum.alert) -> str:
        """Save a review item the way the review maintainer writes one."""
        segment = PendingReviewSegment(
            "front_door",
            time.time() - 60,
            severity,
            {"1700000000.0-abc123": "person"},
            {},
            ["yard"],
            {"bark"},
        )
        segment.thumb_time = segment.start_time + 1
        segment.last_alert_time = segment.start_time + 10
        ReviewSegment.insert(segment.get_data(ended)).execute()
        return segment.id

    def test_info(self):
        resp = self.client.get("/info")

        assert_matches(self, ServerInfoResponse, resp)

    def test_app_session(self):
        User.create(
            username="admin",
            role="admin",
            password_hash=hash_password("test-password", iterations=10),
            notification_tokens=[],
        )
        login = self.client.post(
            "/auth/token",
            json={"user": "admin", "password": "test-password", "device_name": "Phone"},
        )
        assert_matches(self, AppTokenResponse, login)
        refresh = self.client.post(
            "/auth/token/refresh", json={"refresh_token": login.json()["refresh_token"]}
        )
        assert_matches(self, AppTokenResponse, refresh)
        sessions = self.client.get("/auth/sessions")
        assert_matches(self, AppSessionResponse, sessions, many=True)
        self.assertEqual(len(sessions.json()), 1)

    def test_profile(self):
        resp = self.client.get("/profile")

        assert_matches(self, ProfileResponse, resp)

    def test_review_list(self):
        self._save_review(ended=True)
        self._save_review(ended=False, severity=SeverityEnum.detection)

        resp = self.client.get("/review")

        self.assertEqual(len(resp.json()), 2)
        assert_matches(self, ReviewSegmentWithStatusResponse, resp, many=True)

    def test_review_by_id(self):
        review_id = self._save_review(ended=True)

        resp = self.client.get(f"/review/{review_id}")

        assert_matches(self, ReviewSegmentResponse, resp)

    def test_reviews_by_ids(self):
        first = self._save_review(ended=True)
        second = self._save_review(ended=False)

        resp = self.client.get(f"/review_ids?ids={first},{second}")

        assert_matches(self, ReviewSegmentResponse, resp, many=True)

    def test_review_from_event(self):
        self._save_review(ended=True)

        resp = self.client.get("/review/event/1700000000.0-abc123")

        assert_matches(self, ReviewSegmentResponse, resp)

    def test_review_saved_by_an_older_version(self):
        ReviewSegment.insert(
            id="old",
            camera="front_door",
            start_time=time.time() - 60,
            end_time=time.time() - 30,
            severity="alert",
            thumb_path="/media/frigate/clips/review/thumb-front_door-old.webp",
            data={"detections": [], "objects": [], "zones": [], "audio": []},
        ).execute()

        resp = self.client.get("/review/old")

        assert_matches(self, ReviewSegmentResponse, resp)
        self.assertEqual(
            ReviewData.model_validate(resp.json()["data"]).sub_labels, None
        )
