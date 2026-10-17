/**
 * Data from one server, cached with SWR under the server's id so the same
 * path on two servers never collides.
 */

import type {
  FrigateConfigResponse,
  Profile,
  ReviewSegment,
  ReviewSegmentWithStatus,
  ReviewSeverity,
} from "@frigate/contracts";
import useSWR, { type SWRConfiguration } from "swr";
import { cameraLabel } from "../cameras.ts";
import type { Connection } from "../servers/ServersProvider.tsx";

export class ApiError extends Error {
  constructor(readonly status: number) {
    super(`Request failed (HTTP ${status})`);
    this.name = "ApiError";
  }
}

/** The data of an openapi-fetch result, or an ApiError. */
export async function unwrap<T>(
  result: Promise<{ data?: T; error?: unknown; response: Response }>,
): Promise<T> {
  const { data, error, response } = await result;
  if (error !== undefined || data === undefined) {
    throw new ApiError(response.status);
  }
  return data;
}

/** The SWR key for data from a server; mutate with a matching filter. */
export function serverKey(
  connection: Connection,
  ...parts: unknown[]
): unknown[] {
  return [connection.server.id, connection.server.url, ...parts];
}

export function useConfig(connection: Connection) {
  return useSWR(serverKey(connection, "config"), async () => {
    // /config has no response model; its type comes from the config schema
    const data = await unwrap(connection.api.GET("/config"));
    return data as FrigateConfigResponse;
  });
}

export function useProfile(connection: Connection) {
  return useSWR<Profile>(serverKey(connection, "profile"), () =>
    unwrap(connection.api.GET("/profile")),
  );
}

export const REVIEW_LIMIT = 50;

export interface ReviewQuery {
  severity?: ReviewSeverity;
  camera?: string;
}

/** The latest review items from the last week, newest first. */
export function fetchReviews(
  connection: Connection,
  query: ReviewQuery,
): Promise<ReviewSegmentWithStatus[]> {
  return unwrap(
    connection.api.GET("/review", {
      params: {
        query: {
          limit: REVIEW_LIMIT,
          // the API defaults to the last day; reach back a week
          after: Date.now() / 1000 - 7 * 24 * 3600,
          ...(query.severity ? { severity: query.severity } : {}),
          ...(query.camera ? { cameras: query.camera } : {}),
        },
      },
    }),
  );
}

export function useReviews(
  connection: Connection,
  query: ReviewQuery,
  options?: SWRConfiguration<ReviewSegmentWithStatus[]>,
) {
  return useSWR<ReviewSegmentWithStatus[]>(
    serverKey(
      connection,
      "review",
      query.severity ?? "all",
      query.camera ?? "all",
    ),
    () => fetchReviews(connection, query),
    options,
  );
}

/** Review items from several servers, merged newest first. */
export interface ServerReviews {
  items: { connection: Connection; review: ReviewSegmentWithStatus }[];
  /** Servers that couldn't be reached. */
  failed: Connection[];
}

export function useAllReviews(
  connections: Connection[],
  query: ReviewQuery,
  options?: SWRConfiguration<ServerReviews>,
) {
  return useSWR<ServerReviews>(
    [
      "all-reviews",
      query.severity ?? "all",
      ...connections.map((c) => `${c.server.id}@${c.server.url}`),
    ],
    async () => {
      const results = await Promise.allSettled(
        connections.map((connection) => fetchReviews(connection, query)),
      );
      const items: ServerReviews["items"] = [];
      const failed: Connection[] = [];
      results.forEach((result, index) => {
        const connection = connections[index]!;
        if (result.status === "fulfilled") {
          items.push(...result.value.map((review) => ({ connection, review })));
        } else {
          failed.push(connection);
        }
      });
      items.sort((a, b) => b.review.start_time - a.review.start_time);
      return { items, failed };
    },
    options,
  );
}

/** Each server's camera labels, for naming cameras in mixed lists. */
export function useCameraLabels(connections: Connection[]) {
  return useSWR<Record<string, Record<string, string>>>(
    [
      "camera-labels",
      ...connections.map((c) => `${c.server.id}@${c.server.url}`),
    ],
    async () => {
      const results = await Promise.allSettled(
        connections.map((c) => unwrap(c.api.GET("/config"))),
      );
      const labels: Record<string, Record<string, string>> = {};
      results.forEach((result, index) => {
        if (result.status !== "fulfilled") {
          return;
        }
        const config = result.value as FrigateConfigResponse;
        labels[connections[index]!.server.id] = Object.fromEntries(
          Object.entries(config.cameras).map(([name, camera]) => [
            name,
            cameraLabel(name, camera.friendly_name),
          ]),
        );
      });
      return labels;
    },
    { revalidateOnFocus: false },
  );
}

/** Mark review items reviewed for the signed-in user. */
export async function markReviewed(
  connection: Connection,
  ids: string[],
): Promise<void> {
  await unwrap(
    connection.api.POST("/reviews/viewed", { body: { ids, reviewed: true } }),
  );
}

export function useReview(connection: Connection, reviewId: string) {
  return useSWR<ReviewSegment>(
    serverKey(connection, "review-item", reviewId),
    () =>
      unwrap(
        connection.api.GET("/review/{review_id}", {
          params: { path: { review_id: reviewId } },
        }),
      ),
  );
}
