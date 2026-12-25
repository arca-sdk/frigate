import { describe, expect, it, vi } from "vitest";
import { jsonEqual, TopicStore } from "./store.ts";

const message = (topic: string, payload: unknown) =>
  JSON.stringify({ topic, payload });

describe("TopicStore", () => {
  it("keeps each topic's latest value and notifies its listeners", () => {
    const store = new TopicStore();
    const listener = vi.fn();
    store.subscribe("front/detect/state", listener);

    store.apply(message("front/detect/state", "ON"));
    store.apply(message("front/detect/state", "ON"));
    store.apply(message("back/detect/state", "OFF"));

    expect(store.get("front/detect/state")).toBe("ON");
    expect(listener).toHaveBeenCalledTimes(1);
  });

  it("skips objects equal to the current value", () => {
    const store = new TopicStore();
    const listener = vi.fn();
    store.subscribe("stats", listener);

    store.apply(message("stats", { cpu: { a: [1, 2] } }));
    store.apply(message("stats", { cpu: { a: [1, 2] } }));
    store.apply(message("stats", { cpu: { a: [1, 3] } }));

    expect(listener).toHaveBeenCalledTimes(2);
  });

  it("expands camera_activity into per-camera topics", () => {
    const store = new TopicStore();
    const activity = {
      front: {
        motion: true,
        config: {
          record: true,
          detect: false,
          enabled: true,
          notifications_suspended: 1700,
        },
      },
    };

    store.apply(message("camera_activity", JSON.stringify(activity)));

    expect(store.get("camera_activity/front")).toEqual(activity.front);
    expect(store.get("front/recordings/state")).toBe("ON");
    expect(store.get("front/detect/state")).toBe("OFF");
    expect(store.get("front/enabled/state")).toBe("ON");
    expect(store.get("front/notifications/suspended")).toBe("1700");
  });

  it("ignores a repeated snapshot until told to apply it again", () => {
    const store = new TopicStore();
    const listener = vi.fn();
    store.subscribe("camera_activity/front", listener);
    const snapshot = message(
      "camera_activity",
      JSON.stringify({ front: { motion: false } }),
    );

    store.apply(snapshot);
    store.apply(snapshot);
    store.invalidateCameraActivity();
    store.apply(snapshot);

    expect(listener).toHaveBeenCalledTimes(2);
  });

  it("feeds every message to feed subscribers", () => {
    const store = new TopicStore();
    const feed = vi.fn();
    store.subscribeFeed(feed);

    store.apply(message("events", { type: "new" }));

    expect(feed).toHaveBeenCalledWith(
      expect.objectContaining({
        topic: "events",
        payload: { type: "new" },
        id: "0",
      }),
    );
  });

  it("ignores messages that aren't JSON", () => {
    const store = new TopicStore();

    expect(() => store.apply("not json")).not.toThrow();
  });

  it("forgets everything on reset", () => {
    const store = new TopicStore();
    const listener = vi.fn();
    store.subscribe("a", listener);
    store.apply(message("a", 1));

    store.reset();
    store.apply(message("a", 2));

    expect(store.get("a")).toBe(2);
    expect(listener).toHaveBeenCalledTimes(1);
  });

  it("keeps replacement listeners when old subscriptions are cleaned up", () => {
    const store = new TopicStore();
    const listener = vi.fn();
    const unsubscribe = store.subscribe("a", listener);
    const unsubscribeFeed = store.subscribeFeed(listener);
    store.reset();
    store.subscribe("a", listener);
    store.subscribeFeed(listener);
    unsubscribe();
    unsubscribeFeed();
    store.apply(message("a", 1));
    expect(listener).toHaveBeenCalledTimes(2);
  });
});

describe("jsonEqual", () => {
  it("compares parsed JSON deeply", () => {
    expect(jsonEqual({ a: [1, { b: null }] }, { a: [1, { b: null }] })).toBe(
      true,
    );
    expect(jsonEqual({ a: 1 }, { a: 1, b: undefined })).toBe(false);
    expect(jsonEqual([1], { 0: 1 })).toBe(false);
    expect(jsonEqual(null, {})).toBe(false);
  });
});
