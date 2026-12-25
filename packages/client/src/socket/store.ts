/**
 * The latest value of every websocket topic, with listeners per topic.
 *
 * Frigate sends each camera's state as one `camera_activity` message; the
 * store also expands it into the per-camera topics (`front/detect/state` and
 * so on) that the server would otherwise send one by one.
 */

/** A message on Frigate's websocket. */
export interface Update {
  topic: string;
  payload: unknown;
  retain: boolean;
}

export interface FeedMessage {
  topic: string;
  payload: unknown;
  /** Milliseconds since the epoch, when the message arrived. */
  timestamp: number;
  id: string;
}

type Listener = () => void;

/** Settings in a camera_activity snapshot, mapped to their own topics. */
const SWITCH_TOPICS: ReadonlyArray<readonly [string, string]> = [
  ["record", "recordings/state"],
  ["enabled", "enabled/state"],
  ["detect", "detect/state"],
  ["snapshots", "snapshots/state"],
  ["audio", "audio/state"],
  ["audio_transcription", "audio_transcription/state"],
  ["notifications", "notifications/state"],
  ["autotracking", "ptz_autotracker/state"],
  ["alerts", "review_alerts/state"],
  ["detections", "review_detections/state"],
  ["object_descriptions", "object_descriptions/state"],
  ["review_descriptions", "review_descriptions/state"],
];

/** Deep equality for values parsed from JSON. */
export function jsonEqual(a: unknown, b: unknown): boolean {
  if (a === b) {
    return true;
  }
  if (
    typeof a !== "object" ||
    typeof b !== "object" ||
    a === null ||
    b === null
  ) {
    return false;
  }
  if (Array.isArray(a) !== Array.isArray(b)) {
    return false;
  }
  if (Array.isArray(a)) {
    const other = b as unknown[];
    return (
      a.length === other.length &&
      a.every((item, i) => jsonEqual(item, other[i]))
    );
  }

  const left = a as Record<string, unknown>;
  const right = b as Record<string, unknown>;
  const keys = Object.keys(left);
  return (
    keys.length === Object.keys(right).length &&
    keys.every(
      (key) => Object.hasOwn(right, key) && jsonEqual(left[key], right[key]),
    )
  );
}

export class TopicStore {
  private readonly values = new Map<string, unknown>();
  private readonly listeners = new Map<string, Set<Listener>>();
  private feed = new Set<(message: FeedMessage) => void>();
  private nextId = 0;
  // The raw camera_activity text last applied, so an unchanged snapshot is
  // skipped without parsing it or diffing every camera.
  private lastActivity: string | null = null;

  /** Apply a raw message from the socket. */
  apply(raw: string): void {
    let message: Update | null;
    try {
      message = JSON.parse(raw) as Update | null;
    } catch {
      return;
    }
    if (!message || typeof message.topic !== "string") {
      return;
    }

    const { topic, payload } = message;
    if (topic === "camera_activity") {
      this.applyCameraActivity(payload);
    } else {
      this.set(topic, payload);
    }

    if (this.feed.size > 0) {
      const entry: FeedMessage = {
        topic,
        payload,
        timestamp: Date.now(),
        id: String(this.nextId++),
      };
      for (const subscriber of [...this.feed]) {
        subscriber(entry);
      }
    }
  }

  get(topic: string): unknown {
    return this.values.get(topic);
  }

  /** Listen for changes to one topic. Returns the unsubscribe function. */
  subscribe(topic: string, listener: Listener): () => void {
    let set = this.listeners.get(topic);
    if (!set) {
      set = new Set();
      this.listeners.set(topic, set);
    }
    set.add(listener);
    return () => {
      set.delete(listener);
      if (set.size === 0 && this.listeners.get(topic) === set) {
        this.listeners.delete(topic);
      }
    };
  }

  /** Receive every message as it arrives. */
  subscribeFeed(subscriber: (message: FeedMessage) => void): () => void {
    const feed = this.feed;
    feed.add(subscriber);
    return () => feed.delete(subscriber);
  }

  /**
   * Make the next camera_activity snapshot apply in full even if it matches
   * the last one, because state may have changed while no messages arrived.
   */
  invalidateCameraActivity(): void {
    this.lastActivity = null;
  }

  /** Forget every value and listener, such as when signing out. */
  reset(): void {
    this.values.clear();
    this.listeners.clear();
    this.feed = new Set();
    this.lastActivity = null;
    this.nextId = 0;
  }

  private set(topic: string, value: unknown): void {
    const previous = this.values.get(topic);
    // snapshots always notify, so views can reconcile local state that
    // drifted from an unchanged snapshot
    const isSnapshot = topic.startsWith("camera_activity/");
    if (!isSnapshot && (previous === value || jsonEqual(previous, value))) {
      return;
    }

    this.values.set(topic, value);
    const listeners = this.listeners.get(topic);
    if (listeners) {
      // a listener may unsubscribe others while this runs
      for (const listener of [...listeners]) {
        listener();
      }
    }
  }

  private applyCameraActivity(payload: unknown): void {
    if (typeof payload !== "string" || payload === this.lastActivity) {
      return;
    }
    this.lastActivity = payload;

    let activity: Record<string, { config?: Record<string, unknown> } | null>;
    try {
      activity = JSON.parse(payload);
    } catch {
      return;
    }

    for (const [camera, state] of Object.entries(activity)) {
      this.set(`camera_activity/${camera}`, state);

      const config = state?.config;
      if (!config) {
        continue;
      }
      for (const [key, topic] of SWITCH_TOPICS) {
        this.set(`${camera}/${topic}`, config[key] ? "ON" : "OFF");
      }
      this.set(
        `${camera}/notifications/suspended`,
        String(config.notifications_suspended ?? 0),
      );
    }
  }
}
