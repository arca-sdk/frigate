"""Request bodies for app sign-in."""

from pydantic import BaseModel, Field


class AppTokenPasswordBody(BaseModel):
    user: str
    password: str
    device_name: str = Field(
        min_length=1,
        max_length=100,
        description="Name of the device, shown when listing signed-in apps",
    )


class AppTokenRefreshBody(BaseModel):
    refresh_token: str
