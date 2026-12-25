/**
 * Typed calls to Frigate's API, following the generated contracts:
 *
 *   const api = createApi({ serverUrl, auth });
 *   const { data } = await api.GET("/review", { params: { query: { limit: 50 } } });
 */

import type { paths } from "@frigate/contracts";
import createClient, { type Client } from "openapi-fetch";
import type { AppAuth } from "./auth.ts";
import { defaultFetch, type FetchLike, serverPath } from "./server.ts";

export type FrigateApi = Client<paths>;

export interface ApiOptions {
  serverUrl: URL;
  /** Null for a server with sign-in turned off. */
  auth: AppAuth | null;
  fetch?: FetchLike;
}

/**
 * A fetch that signs requests with the app's access token. A 401 means the
 * token was revoked or the user's role changed, so it refreshes once and
 * retries; if the session itself is gone, the refresh throws SessionEndedError.
 */
export function authorizedFetch(
  auth: AppAuth | null,
  fetchImpl: FetchLike,
): FetchLike {
  return async (request) => {
    // Frigate refuses state-changing requests that carry an Origin without it
    request.headers.set("X-CSRF-TOKEN", "1");
    if (auth === null) {
      return fetchImpl(request);
    }

    const retry = request.clone();
    request.headers.set("Authorization", `Bearer ${await auth.accessToken()}`);
    const response = await fetchImpl(request);
    if (response.status !== 401) {
      return response;
    }

    const refreshed = await auth.refresh();
    retry.headers.set("Authorization", `Bearer ${refreshed.accessToken}`);
    return fetchImpl(retry);
  };
}

export function createApi(options: ApiOptions): FrigateApi {
  return createClient<paths>({
    // the spec's paths are relative to /api, without a trailing slash
    baseUrl: serverPath(options.serverUrl, "api").toString(),
    fetch: authorizedFetch(options.auth, options.fetch ?? defaultFetch),
  });
}
