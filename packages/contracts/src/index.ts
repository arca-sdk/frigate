/**
 * Types for Frigate's API, shared by every app that talks to it.
 *
 * Everything here is generated from the backend: the OpenAPI spec types the
 * endpoints, and the config schema types /config. After changing either, run
 * `python3 generate_api_auth_spec.py`, `python3 generate_client_schemas.py`
 * and `pnpm contracts:generate`.
 */

import type { components } from "./generated/api.ts";
import type { CameraConfig, FrigateConfig } from "./generated/config.ts";

export type { components, operations, paths } from "./generated/api.ts";
export type * from "./generated/config.ts";
export { API_VERSION } from "./generated/apiVersion.ts";

type Schemas = components["schemas"];

export type ServerInfo = Schemas["ServerInfoResponse"];
export type AppToken = Schemas["AppTokenResponse"];
export type AppSession = Schemas["AppSessionResponse"];
export type Profile = Schemas["ProfileResponse"];
export type GenericResponse = Schemas["GenericResponse"];

export type ReviewSeverity = Schemas["SeverityEnum"];
export type ReviewData = Schemas["ReviewData"];
export type ReviewSegment = Schemas["ReviewSegmentResponse"];
export type ReviewSegmentWithStatus =
  Schemas["ReviewSegmentWithStatusResponse"];

// Profile overrides are serialized with exclude_unset, even inside sections.
type ProfileOverride<T> = T extends (infer U)[]
  ? ProfileOverride<U>[]
  : T extends object
    ? { [K in keyof T]?: ProfileOverride<T[K]> }
    : T;

/** A camera as /config returns it, with the commands Frigate runs for it. */
export type CameraConfigResponse = Omit<CameraConfig, "profiles"> & {
  profiles: Record<string, ProfileOverride<CameraConfig["profiles"][string]>>;
  ffmpeg_cmds: { cmd: string; roles: string[] }[];
};

/**
 * /config as the API returns it. Credentials are redacted, and only admins
 * receive environment_vars.
 */
export type FrigateConfigResponse = Omit<
  FrigateConfig,
  "cameras" | "environment_vars"
> & {
  cameras: Record<string, CameraConfigResponse>;
  environment_vars?: FrigateConfig["environment_vars"];
};
