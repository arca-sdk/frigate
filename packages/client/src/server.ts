/**
 * Finding a Frigate server and deciding whether this app can talk to it.
 */

import { API_VERSION, type ServerInfo } from "@frigate/contracts";

export type FetchLike = (input: Request) => Promise<Response>;

export const defaultFetch: FetchLike = (input) => fetch(input);

export class InvalidServerUrlError extends Error {
  constructor(readonly input: string) {
    super(`Not a server address: ${input}`);
    this.name = "InvalidServerUrlError";
  }
}

/** The server didn't answer, so it may be offline or the address is wrong. */
export class ServerUnreachableError extends Error {
  constructor(
    readonly url: string,
    options?: ErrorOptions,
  ) {
    super(`Could not reach ${url}`, options);
    this.name = "ServerUnreachableError";
  }
}

/** Something answered, but not a Frigate that apps can connect to. */
export class NotFrigateError extends Error {
  constructor(
    readonly url: string,
    readonly status: number,
  ) {
    super(`${url} did not answer like a Frigate server (HTTP ${status})`);
    this.name = "NotFrigateError";
  }
}

/**
 * Turn what someone typed into the server's base URL, ending in a slash.
 *
 * Accepts a bare host ("frigate.local:8971"), which gets https, and drops a
 * query, fragment or trailing "/api". Any other path is kept, because Frigate
 * can be served under a base path.
 */
export function normalizeServerUrl(input: string): URL {
  const trimmed = input.trim();
  const withScheme = /^[a-z][a-z\d+.-]*:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  let url: URL;
  try {
    url = new URL(withScheme);
  } catch {
    throw new InvalidServerUrlError(input);
  }
  if (
    (url.protocol !== "https:" && url.protocol !== "http:") ||
    !url.hostname
  ) {
    throw new InvalidServerUrlError(input);
  }

  url.search = "";
  url.hash = "";
  url.username = "";
  url.password = "";
  const path = url.pathname.replace(/\/+$/, "").replace(/\/api$/, "");
  url.pathname = `${path}/`;
  return url;
}

/** Resolve a path such as "api/info" against the server's base URL. */
export function serverPath(serverUrl: URL, path: string): URL {
  return new URL(path.replace(/^\/+/, ""), serverUrl);
}

function isServerInfo(value: unknown): value is ServerInfo {
  if (value === null || typeof value !== "object") {
    return false;
  }
  const info = value as Record<string, unknown>;
  return (
    Number.isInteger(info.api_version) &&
    Number.isInteger(info.api_min_version) &&
    typeof info.auth_enabled === "boolean"
  );
}

/**
 * Ask a server what it supports. Servers older than the app API answer /info
 * with 401 or 404, which reads as a server that needs updating.
 */
export async function fetchServerInfo(
  serverUrl: URL,
  fetchImpl: FetchLike = defaultFetch,
): Promise<ServerInfo | null> {
  const url = serverPath(serverUrl, "api/info");
  let response: Response;
  try {
    response = await fetchImpl(
      new Request(url, { headers: { Accept: "application/json" } }),
    );
  } catch (error) {
    throw new ServerUnreachableError(serverUrl.toString(), { cause: error });
  }

  if (response.status === 401 || response.status === 404) {
    return null;
  }

  const body: unknown = response.ok
    ? await response.json().catch(() => null)
    : null;
  if (!isServerInfo(body)) {
    throw new NotFrigateError(serverUrl.toString(), response.status);
  }
  return body;
}

export type Compatibility =
  | { compatible: true }
  | {
      compatible: false;
      /** Which side has to be updated before they can talk. */
      update: "server" | "app";
    };

/**
 * Whether an app built against `appVersion` of the API can use this server.
 * `info` is null for a server that predates the app API.
 */
export function checkCompatibility(
  info: ServerInfo | null,
  appVersion: number = API_VERSION,
): Compatibility {
  if (info === null || appVersion > info.api_version) {
    return { compatible: false, update: "server" };
  }
  if (appVersion < info.api_min_version) {
    return { compatible: false, update: "app" };
  }
  return { compatible: true };
}
