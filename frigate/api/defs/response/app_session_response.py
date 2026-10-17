"""Responses for app sign-in and server info."""

from typing import Literal

from pydantic import BaseModel, Field


class ServerInfoResponse(BaseModel):
    api_version: int = Field(description="Version of the API this server speaks")
    api_min_version: int = Field(
        description="Oldest API version an app may use with this server"
    )
    auth_enabled: bool = Field(description="Whether apps must sign in")


class AppTokenResponse(BaseModel):
    access_token: str
    token_type: Literal["Bearer"] = "Bearer"
    expires_in: int = Field(description="Seconds until the access token expires")
    refresh_token: str = Field(
        description="Trade for a new access token; each trade replaces it"
    )
    session_id: str
    user: str
    role: str


class AppSessionResponse(BaseModel):
    id: str
    name: str
    created_at: float = Field(description="Unix time the app signed in")
    last_used_at: float = Field(
        description="Unix time the app last refreshed its access token"
    )
    current: bool = Field(description="Whether this request came from this app")


class ProfileResponse(BaseModel):
    username: str
    role: str
    allowed_cameras: list[str] = Field(
        description="Cameras this user may see; every camera for full access"
    )
