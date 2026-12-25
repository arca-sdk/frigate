/**
 * A websocket to Frigate's /ws that reconnects with backoff and feeds a
 * TopicStore.
 *
 * Browsers authenticate the socket with their cookie. Apps can't set headers
 * on a browser WebSocket, but React Native's accepts them, so the app passes
 * a factory that adds its Authorization header.
 */

import type { TopicStore, Update } from "./store.ts";

/**
 * The part of the WebSocket API this uses, shared by browsers and React
 * Native. Handlers take `never` so each platform's own event types fit.
 */
export interface WebSocketLike {
  readonly readyState: number;
  onopen: ((event: never) => void) | null;
  onmessage: ((event: never) => void) | null;
  onclose: ((event: never) => void) | null;
  onerror: ((event: never) => void) | null;
  send(data: string): void;
  close(): void;
}

export type WebSocketFactory = (
  url: string,
) => WebSocketLike | Promise<WebSocketLike>;

export type SocketStatus = "connecting" | "open" | "closed";

export interface FrigateSocketOptions {
  /** ws:// or wss:// address of /ws. */
  url: string;
  store: TopicStore;
  createWebSocket: WebSocketFactory;
  /** Longest wait between reconnect attempts. */
  maxReconnectDelayMs?: number;
}

const OPEN = 1;
const BASE_RECONNECT_DELAY_MS = 1000;
const DEFAULT_MAX_RECONNECT_DELAY_MS = 30_000;

/** The ws:// address of /ws for a server's base URL. */
export function socketUrl(serverUrl: URL): string {
  const url = new URL("ws", serverUrl);
  url.protocol = url.protocol === "https:" ? "wss:" : "ws:";
  return url.toString();
}

export class FrigateSocket {
  private socket: WebSocketLike | null = null;
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  private attempt = 0;
  private generation = 0;
  private running = false;
  private currentStatus: SocketStatus = "closed";
  // sends made while disconnected, latest per topic, flushed once open
  private readonly pending = new Map<string, Update>();
  private readonly statusListeners = new Set<(status: SocketStatus) => void>();

  constructor(private readonly options: FrigateSocketOptions) {}

  get status(): SocketStatus {
    return this.currentStatus;
  }

  start(): void {
    if (this.running) {
      return;
    }
    this.running = true;
    void this.connect();
  }

  stop(): void {
    this.running = false;
    this.disconnect();
    this.pending.clear();
    this.setStatus("closed");
  }

  private disconnect(): void {
    this.generation++;
    if (this.reconnectTimer !== null) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    const socket = this.socket;
    this.socket = null;
    if (socket) {
      socket.onopen = null;
      socket.onmessage = null;
      socket.onclose = null;
      socket.onerror = null;
      socket.close();
    }
  }

  /** Reconnect now instead of waiting out the backoff, e.g. on app resume. */
  reconnectNow(): void {
    if (!this.running || this.socket?.readyState === OPEN) {
      return;
    }
    this.disconnect();
    this.attempt = 0;
    void this.connect();
  }

  send(update: Update): void {
    const socket = this.socket;
    if (socket?.readyState === OPEN) {
      socket.send(JSON.stringify(update));
    } else {
      this.pending.set(update.topic, update);
    }
  }

  /** Ask the server for a fresh camera_activity snapshot. */
  requestCameraActivity(): void {
    this.options.store.invalidateCameraActivity();
    this.send({ topic: "onConnect", payload: "", retain: false });
  }

  onStatus(listener: (status: SocketStatus) => void): () => void {
    this.statusListeners.add(listener);
    return () => this.statusListeners.delete(listener);
  }

  private async connect(): Promise<void> {
    const generation = this.generation;
    this.setStatus("connecting");

    let socket: WebSocketLike;
    try {
      socket = await this.options.createWebSocket(this.options.url);
    } catch {
      if (generation === this.generation) {
        this.scheduleReconnect();
      }
      return;
    }
    if (generation !== this.generation) {
      socket.close();
      return;
    }
    this.socket = socket;

    socket.onopen = () => {
      this.attempt = 0;
      this.setStatus("open");
      // messages may have been missed while disconnected, so the snapshot
      // requested here must apply in full
      this.options.store.invalidateCameraActivity();
      socket.send(
        JSON.stringify({ topic: "onConnect", message: "", retain: false }),
      );
      for (const update of this.pending.values()) {
        socket.send(JSON.stringify(update));
      }
      this.pending.clear();
    };

    socket.onmessage = (event: { data: unknown }) => {
      if (typeof event.data === "string") {
        this.options.store.apply(event.data);
      }
    };

    socket.onclose = () => {
      if (this.socket === socket) {
        this.socket = null;
        this.scheduleReconnect();
      }
    };

    socket.onerror = () => {
      socket.close();
    };
  }

  private scheduleReconnect(): void {
    if (!this.running) {
      return;
    }
    this.setStatus("closed");
    const max =
      this.options.maxReconnectDelayMs ?? DEFAULT_MAX_RECONNECT_DELAY_MS;
    const delay = Math.min(BASE_RECONNECT_DELAY_MS * 2 ** this.attempt, max);
    this.attempt++;
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null;
      void this.connect();
    }, delay);
  }

  private setStatus(status: SocketStatus): void {
    if (status === this.currentStatus) {
      return;
    }
    this.currentStatus = status;
    for (const listener of [...this.statusListeners]) {
      listener(status);
    }
  }
}
