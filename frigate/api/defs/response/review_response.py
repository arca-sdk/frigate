from datetime import datetime
from typing import Any

from pydantic import BaseModel, Field

from frigate.review.types import SeverityEnum


class ReviewData(BaseModel):
    """What a review item contains.

    Items saved by older versions lack the keys added since, so those are
    optional.
    """

    detections: list[str] = Field(description="Ids of the tracked objects")
    objects: list[str] = Field(description="Labels of the tracked objects")
    zones: list[str]
    audio: list[str] = Field(description="Audio labels heard")
    sub_labels: list[str] | None = None
    verified_objects: list[str] | None = None
    classification_state_changes: list[dict[str, Any]] | None = None
    thumb_time: float | None = Field(
        default=None, description="Unix time of the frame used as the thumbnail"
    )
    metadata: dict[str, Any] | None = Field(
        default=None, description="Generative AI description, once generated"
    )


class ReviewSegmentResponse(BaseModel):
    id: str
    camera: str
    start_time: float = Field(description="Unix time")
    end_time: float | None = Field(description="Unix time; null while ongoing")
    severity: SeverityEnum
    thumb_path: str
    data: ReviewData


class ReviewSegmentWithStatusResponse(ReviewSegmentResponse):
    has_been_reviewed: bool = Field(
        description="Whether the requesting user marked the item reviewed"
    )


class Last24HoursReview(BaseModel):
    reviewed_alert: int
    reviewed_detection: int
    total_alert: int
    total_detection: int


class DayReview(BaseModel):
    day: datetime
    reviewed_alert: int
    reviewed_detection: int
    total_alert: int
    total_detection: int


class ReviewSummaryResponse(BaseModel):
    last24Hours: Last24HoursReview
    root: dict[str, DayReview]


class ReviewActivityMotionResponse(BaseModel):
    start_time: int
    motion: float
    camera: str
