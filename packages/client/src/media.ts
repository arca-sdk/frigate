/**
 * Addresses of images and video on a Frigate server. Each needs the same
 * Authorization header as API calls, so pass `mediaHeaders()` to the image or
 * video component that loads it.
 */

import type { ReviewSegment } from "@frigate/contracts";
import type { AppAuth } from "./auth.ts";
import { serverPath } from "./server.ts";

/** Where Frigate keeps media inside its container; URLs drop this prefix. */
const MEDIA_ROOT = "/media/frigate/";

export async function mediaHeaders(
  auth: AppAuth | null,
): Promise<Record<string, string>> {
  return auth === null
    ? {}
    : { Authorization: `Bearer ${await auth.accessToken()}` };
}

/** The camera's most recent frame. Change `cacheKey` to fetch a newer one. */
export function latestFrameUrl(
  serverUrl: URL,
  camera: string,
  options: { height?: number; cacheKey?: string | number } = {},
): string {
  const url = serverPath(
    serverUrl,
    `api/${encodeURIComponent(camera)}/latest.webp`,
  );
  if (options.height !== undefined) {
    url.searchParams.set("height", String(Math.round(options.height)));
  }
  if (options.cacheKey !== undefined) {
    url.searchParams.set("cache", String(options.cacheKey));
  }
  return url.toString();
}

/** The thumbnail saved for a review item. */
export function reviewThumbnailUrl(
  serverUrl: URL,
  review: Pick<ReviewSegment, "thumb_path">,
): string {
  const path = review.thumb_path.startsWith(MEDIA_ROOT)
    ? review.thumb_path.slice(MEDIA_ROOT.length)
    : review.thumb_path;
  return serverPath(serverUrl, path).toString();
}

/** An HLS playlist of the camera's recordings between two Unix times. */
export function recordingPlaylistUrl(
  serverUrl: URL,
  camera: string,
  startTime: number,
  endTime: number,
): string {
  const start = Math.floor(startTime);
  const end = Math.ceil(endTime);
  return serverPath(
    serverUrl,
    `vod/${encodeURIComponent(camera)}/start/${start}/end/${end}/index.m3u8`,
  ).toString();
}
