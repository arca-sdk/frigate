import { describe, expect, it } from "vitest";
import {
  createServerUpdater,
  defaultServerName,
  type KeyValueStore,
  loadServers,
  newServerId,
  type SavedServer,
  saveServers,
  sessionStoreFor,
  withServer,
} from "./registry.ts";

class MemoryKeyValueStore implements KeyValueStore {
  readonly values = new Map<string, string>();

  async getItem(key: string) {
    return this.values.get(key) ?? null;
  }

  async setItem(key: string, value: string) {
    this.values.set(key, value);
  }

  async deleteItem(key: string) {
    this.values.delete(key);
  }
}

const home: SavedServer = {
  id: "home",
  name: "Home",
  url: "https://frigate.tail1234.ts.net/",
  authEnabled: true,
};
const shop: SavedServer = {
  id: "shop",
  name: "Shop",
  url: "https://k3m9.example-tunnels.net/",
  authEnabled: true,
};

describe("server registry", () => {
  it("keeps servers across launches", async () => {
    const store = new MemoryKeyValueStore();

    await saveServers(store, [home, shop]);

    await expect(loadServers(store)).resolves.toEqual([home, shop]);
  });

  it("starts empty, and ignores anything it can't read", async () => {
    const store = new MemoryKeyValueStore();
    await expect(loadServers(store)).resolves.toEqual([]);

    store.values.set("servers", "not json");
    await expect(loadServers(store)).resolves.toEqual([]);

    store.values.set("servers", JSON.stringify([home, { id: 3 }]));
    await expect(loadServers(store)).resolves.toEqual([home]);
  });

  it("adds new servers at the end", () => {
    expect(withServer([home], shop)).toEqual([home, shop]);
  });

  it("replaces a server saved again in its place", () => {
    const renamed = { ...home, name: "House" };
    const sameAddress = { ...home, id: "home-2" };

    expect(withServer([home, shop], renamed)).toEqual([renamed, shop]);
    expect(withServer([home, shop], sameAddress)).toEqual([sameAddress, shop]);
  });

  it("forgets both old sessions when removal overlaps a replacement", async () => {
    const store = new MemoryKeyValueStore();
    await saveServers(store, [home, shop]);
    const replacement = { ...shop, id: "new-shop" };
    const forgotten: string[] = [];
    const update = createServerUpdater(
      store,
      async (server) => {
        forgotten.push(server.id);
      },
      () => {},
    );

    await Promise.all([
      update((servers) => servers.filter((s) => s.id !== home.id)),
      update((servers) => withServer(servers, replacement)),
    ]);

    expect(forgotten).toEqual([home.id, shop.id]);
    await expect(loadServers(store)).resolves.toEqual([replacement]);
  });

  it("keeps each server's session separately", async () => {
    const store = new MemoryKeyValueStore();
    const homeSessions = sessionStoreFor(store, "home");
    const shopSessions = sessionStoreFor(store, "shop");
    const session = {
      sessionId: "s1",
      user: "bob",
      role: "admin",
      refreshToken: "r",
      accessToken: "a",
      accessTokenExpiresAt: 1,
    };

    await homeSessions.save(session);

    await expect(homeSessions.load()).resolves.toEqual(session);
    await expect(shopSessions.load()).resolves.toBeNull();
    await homeSessions.clear();
    await expect(homeSessions.load()).resolves.toBeNull();
  });

  it("names a server after its address", () => {
    expect(defaultServerName(new URL("https://frigate.tail1234.ts.net/"))).toBe(
      "frigate.tail1234.ts.net",
    );
    expect(defaultServerName(new URL("https://home.example/frigate/"))).toBe(
      "home.example/frigate",
    );
  });

  it("makes ids safe for keychain keys", () => {
    expect(newServerId()).toMatch(/^[a-z0-9]{12}$/);
  });
});
