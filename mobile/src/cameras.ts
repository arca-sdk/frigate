/**
 * Which cameras to show for a server, in the order the user set in Frigate.
 */

import type { FrigateConfigResponse } from "@frigate/contracts";

export interface CameraSummary {
  name: string;
  label: string;
  /** Width over height of the camera's detect stream. */
  aspectRatio: number;
}

const DEFAULT_ASPECT_RATIO = 16 / 9;

/**
 * What to call a camera: its friendly name as the user wrote it, or else its
 * config name with words capitalized, as the web app shows it.
 */
export function cameraLabel(
  name: string,
  friendlyName?: string | null,
): string {
  if (friendlyName) {
    return friendlyName;
  }
  return name
    .split("_")
    .filter(Boolean)
    .map((word) => word[0]!.toUpperCase() + word.slice(1))
    .join(" ");
}

export function camerasFromConfig(
  config: FrigateConfigResponse,
  allowedCameras: readonly string[] | null,
): CameraSummary[] {
  const allowed = allowedCameras === null ? null : new Set(allowedCameras);

  return Object.entries(config.cameras)
    .filter(
      ([name, camera]) =>
        camera.enabled_in_config !== false &&
        camera.ui.dashboard &&
        (allowed === null || allowed.has(name)),
    )
    .sort(
      ([nameA, a], [nameB, b]) =>
        a.ui.order - b.ui.order || nameA.localeCompare(nameB),
    )
    .map(([name, camera]) => {
      const { width, height } = camera.detect;
      return {
        name,
        label: cameraLabel(name, camera.friendly_name),
        aspectRatio: width && height ? width / height : DEFAULT_ASPECT_RATIO,
      };
    });
}

/** The labels in a review item, readable, without repeats. */
export function reviewLabels(data: {
  objects: string[];
  audio: string[];
  sub_labels?: string[] | null;
}): string[] {
  const labels = [
    ...(data.sub_labels ?? []),
    ...data.objects.map((label) => label.replace(/-verified$/, "")),
    ...data.audio,
  ].map((label) => label.replaceAll("_", " "));
  return [...new Set(labels)];
}
