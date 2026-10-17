import type {
  CameraConfigResponse,
  FrigateConfigResponse,
} from "@frigate/contracts";
import { describe, expect, it } from "vitest";
import { camerasFromConfig, reviewLabels } from "./cameras.ts";

function camera(overrides: {
  order?: number;
  dashboard?: boolean;
  enabled_in_config?: boolean;
  friendly_name?: string;
  width?: number;
  height?: number;
}): CameraConfigResponse {
  return {
    enabled_in_config: overrides.enabled_in_config ?? true,
    friendly_name: overrides.friendly_name,
    ui: { order: overrides.order ?? 0, dashboard: overrides.dashboard ?? true },
    detect: { width: overrides.width, height: overrides.height },
  } as unknown as CameraConfigResponse;
}

function config(
  cameras: Record<string, CameraConfigResponse>,
): FrigateConfigResponse {
  return { cameras } as unknown as FrigateConfigResponse;
}

describe("camerasFromConfig", () => {
  it("orders cameras as the UI does and names them for people", () => {
    const result = camerasFromConfig(
      config({
        side_yard: camera({ order: 2 }),
        front_door: camera({
          order: 1,
          friendly_name: "Front door",
          width: 1280,
          height: 960,
        }),
        back: camera({ order: 2 }),
      }),
      null,
    );

    expect(result).toEqual([
      { name: "front_door", label: "Front door", aspectRatio: 4 / 3 },
      { name: "back", label: "Back", aspectRatio: 16 / 9 },
      { name: "side_yard", label: "Side Yard", aspectRatio: 16 / 9 },
    ]);
  });

  it("leaves out cameras that are disabled, hidden, or not allowed", () => {
    const result = camerasFromConfig(
      config({
        off: camera({ enabled_in_config: false }),
        hidden: camera({ dashboard: false }),
        garage: camera({}),
        office: camera({}),
      }),
      ["garage"],
    );

    expect(result.map((c) => c.name)).toEqual(["garage"]);
  });
});

describe("reviewLabels", () => {
  it("lists sub labels, objects and sounds once each", () => {
    expect(
      reviewLabels({
        objects: ["person", "person-verified", "license_plate"],
        audio: ["bark"],
        sub_labels: ["Alice"],
      }),
    ).toEqual(["Alice", "person", "license plate", "bark"]);
  });
});
