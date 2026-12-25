/**
 * The Frigate servers this app knows, and where their sessions are kept.
 *
 * Everything is stored in a key-value store that is the device keychain in
 * the app, so refresh tokens never sit in plain storage.
 */

import type { SessionStore, StoredSession } from "@frigate/client";

export interface SavedServer {
  id: string;
  /** What the user calls it, such as "Home" or "Shop". */
  name: string;
  /** Base URL, as returned by normalizeServerUrl. */
  url: string;
  /** Whether the server asked the app to sign in when it was added. */
  authEnabled: boolean;
}

export interface KeyValueStore {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  deleteItem(key: string): Promise<void>;
}

const SERVERS_KEY = "servers";

const sessionKey = (serverId: string) => `session.${serverId}`;

function isSavedServer(value: unknown): value is SavedServer {
  if (value === null || typeof value !== "object") {
    return false;
  }
  const server = value as Record<string, unknown>;
  return (
    typeof server.id === "string" &&
    typeof server.name === "string" &&
    typeof server.url === "string" &&
    typeof server.authEnabled === "boolean"
  );
}

export async function loadServers(
  store: KeyValueStore,
): Promise<SavedServer[]> {
  const raw = await store.getItem(SERVERS_KEY);
  if (raw === null) {
    return [];
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isSavedServer) : [];
  } catch {
    return [];
  }
}

export async function saveServers(
  store: KeyValueStore,
  servers: SavedServer[],
): Promise<void> {
  await store.setItem(SERVERS_KEY, JSON.stringify(servers));
}

/** Serialize edits so a slow sign-out can't overwrite a later add or removal. */
export function createServerUpdater(
  store: KeyValueStore,
  forget: (server: SavedServer) => Promise<void>,
  publish: (servers: SavedServer[]) => void,
) {
  let pending = Promise.resolve();
  return (edit: (servers: SavedServer[]) => SavedServer[]) => {
    const update = pending.then(async () => {
      const previous = await loadServers(store);
      const next = edit(previous);
      // Adding the same address under a new ID also removes a session.
      const removed = previous.filter(
        (old) => !next.some((s) => s.id === old.id),
      );
      await Promise.all(removed.map(forget));
      await saveServers(store, next);
      publish(next);
    });
    pending = update.catch(() => undefined);
    return update;
  };
}

/**
 * Add a server at the end, or put it in place of the one saved with the same
 * id or address, so signing in again doesn't reorder the list.
 */
export function withServer(
  servers: SavedServer[],
  server: SavedServer,
): SavedServer[] {
  const matches = (s: SavedServer) =>
    s.id === server.id || s.url === server.url;
  const index = servers.findIndex(matches);
  if (index === -1) {
    return [...servers, server];
  }
  return servers.flatMap((s, i) =>
    i === index ? [server] : matches(s) ? [] : [s],
  );
}

/** Where one server's session lives. */
export function sessionStoreFor(
  store: KeyValueStore,
  serverId: string,
): SessionStore {
  const key = sessionKey(serverId);
  return {
    async load() {
      const raw = await store.getItem(key);
      if (raw === null) {
        return null;
      }
      try {
        return JSON.parse(raw) as StoredSession;
      } catch {
        return null;
      }
    },
    save: (session) => store.setItem(key, JSON.stringify(session)),
    clear: () => store.deleteItem(key),
  };
}

/** A name to start with, until the user picks one. */
export function defaultServerName(url: URL): string {
  return url.pathname === "/"
    ? url.hostname
    : `${url.hostname}${url.pathname.replace(/\/$/, "")}`;
}

export function newServerId(random: () => number = Math.random): string {
  return Array.from({ length: 12 }, () =>
    Math.floor(random() * 36).toString(36),
  ).join("");
}
