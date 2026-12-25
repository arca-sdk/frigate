import { describe, expect, it } from "vitest";
import {
  latestFrameUrl,
  recordingPlaylistUrl,
  reviewThumbnailUrl,
} from "./media.ts";

const server = new URL("https://home.example/frigate/");

describe("media URLs", () => {
  it("points at the latest frame, keeping the base path", () => {
    expect(
      latestFrameUrl(server, "front door", { height: 359.6, cacheKey: 7 }),
    ).toBe(
      "https://home.example/frigate/api/front%20door/latest.webp?height=360&cache=7",
    );
  });

  it("serves review thumbnails from their path under /media/frigate", () => {
    expect(
      reviewThumbnailUrl(server, {
        thumb_path: "/media/frigate/clips/review/thumb-front-1.webp",
      }),
    ).toBe("https://home.example/frigate/clips/review/thumb-front-1.webp");
  });

  it("covers whole seconds of recordings", () => {
    expect(recordingPlaylistUrl(server, "yard", 100.7, 130.2)).toBe(
      "https://home.example/frigate/vod/yard/start/100/end/131/index.m3u8",
    );
  });
});
