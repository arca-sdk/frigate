import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FrigateSocket, socketUrl, type WebSocketLike } from "./connection.ts";
import { TopicStore } from "./store.ts";

class FakeWebSocket implements WebSocketLike {
  readyState = 0;
  onopen: ((event: unknown) => void) | null = null;
  onmessage: ((event: { data: unknown }) => void) | null = null;
  onclose: ((event: unknown) => void) | null = null;
  onerror: ((event: unknown) => void) | null = null;
  readonly sent: unknown[] = [];

  constructor(readonly url: string) {}

  send(data: string) {
    this.sent.push(JSON.parse(data));
  }

  close() {
    this.readyState = 3;
    this.onclose?.({});
  }

  open() {
    this.readyState = 1;
    this.onopen?.({});
  }

  receive(topic: string, payload: unknown) {
    this.onmessage?.({ data: JSON.stringify({ topic, payload }) });
  }
}

function setup() {
  const sockets: FakeWebSocket[] = [];
  const store = new TopicStore();
  const socket = new FrigateSocket({
    url: "wss://frigate.example/ws",
    store,
    createWebSocket: (url) => {
      const ws = new FakeWebSocket(url);
      sockets.push(ws);
      return ws;
    },
  });
  return { sockets, store, socket };
}

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

describe("socketUrl", () => {
  it("uses wss for https and keeps the base path", () => {
    expect(socketUrl(new URL("https://home.example/frigate/"))).toBe(
      "wss://home.example/frigate/ws",
    );
    expect(socketUrl(new URL("http://10.0.0.2:5000/"))).toBe(
      "ws://10.0.0.2:5000/ws",
    );
  });
});

describe("FrigateSocket", () => {
  it("announces itself on open, then sends what was queued", async () => {
    const { sockets, socket } = setup();
    socket.start();
    await vi.advanceTimersByTimeAsync(0);
    socket.send({ topic: "front/detect/set", payload: "ON", retain: false });
    socket.send({ topic: "front/detect/set", payload: "OFF", retain: false });

    sockets[0]!.open();

    expect(sockets[0]!.sent).toEqual([
      { topic: "onConnect", message: "", retain: false },
      { topic: "front/detect/set", payload: "OFF", retain: false },
    ]);
    expect(socket.status).toBe("open");
  });

  it("feeds messages into the store", async () => {
    const { sockets, socket, store } = setup();
    socket.start();
    await vi.advanceTimersByTimeAsync(0);
    sockets[0]!.open();

    sockets[0]!.receive("front/motion", "ON");

    expect(store.get("front/motion")).toBe("ON");
  });

  it("reconnects with growing delays and resets them once connected", async () => {
    const { sockets, socket } = setup();
    socket.start();
    await vi.advanceTimersByTimeAsync(0);

    sockets[0]!.close();
    await vi.advanceTimersByTimeAsync(999);
    expect(sockets).toHaveLength(1);
    await vi.advanceTimersByTimeAsync(1);
    expect(sockets).toHaveLength(2);

    sockets[1]!.close();
    await vi.advanceTimersByTimeAsync(2000);
    expect(sockets).toHaveLength(3);

    sockets[2]!.open();
    sockets[2]!.close();
    await vi.advanceTimersByTimeAsync(1000);
    expect(sockets).toHaveLength(4);
  });

  it("waits for an async factory, such as one fetching a token", async () => {
    const store = new TopicStore();
    const created: FakeWebSocket[] = [];
    const socket = new FrigateSocket({
      url: "wss://frigate.example/ws",
      store,
      createWebSocket: async (url) => {
        await Promise.resolve();
        const ws = new FakeWebSocket(url);
        created.push(ws);
        return ws;
      },
    });

    socket.start();
    await vi.advanceTimersByTimeAsync(0);

    expect(created).toHaveLength(1);
  });

  it("retries when the factory fails", async () => {
    const store = new TopicStore();
    let attempts = 0;
    const socket = new FrigateSocket({
      url: "wss://frigate.example/ws",
      store,
      createWebSocket: () => {
        attempts++;
        throw new Error("signed out");
      },
    });

    socket.start();
    await vi.advanceTimersByTimeAsync(1000);

    expect(attempts).toBe(2);
    socket.stop();
  });

  it("stays closed after stop", async () => {
    const { sockets, socket } = setup();
    socket.start();
    await vi.advanceTimersByTimeAsync(0);

    socket.stop();
    await vi.advanceTimersByTimeAsync(60_000);

    expect(sockets).toHaveLength(1);
    expect(socket.status).toBe("closed");
  });

  it("discards pending and connecting sockets on restart", async () => {
    const { sockets, socket, store } = setup();
    socket.start();
    socket.stop();
    socket.start();
    await vi.advanceTimersByTimeAsync(0);
    socket.reconnectNow();
    await vi.advanceTimersByTimeAsync(0);
    for (const stale of sockets.slice(0, 2)) {
      expect(stale.readyState).toBe(3);
      stale.receive("front/motion", "ON");
    }
    expect(store.get("front/motion")).toBeUndefined();
    sockets[2]!.open();
    expect(socket.status).toBe("open");
  });

  it("reconnects at once when asked, skipping the backoff", async () => {
    const { sockets, socket } = setup();
    socket.start();
    await vi.advanceTimersByTimeAsync(0);
    sockets[0]!.close();

    socket.reconnectNow();
    await vi.advanceTimersByTimeAsync(0);

    expect(sockets).toHaveLength(2);
  });
});
