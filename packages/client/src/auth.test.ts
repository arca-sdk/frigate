import { describe, expect, it, vi } from "vitest";
import {
  AppAuth,
  SessionEndedError,
  SignInError,
  type StoredSession,
} from "./auth.ts";
import { FakeFrigate, MemoryStore, SERVER_URL } from "./test/fakeServer.ts";

function setup() {
  const server = new FakeFrigate();
  const store = new MemoryStore();
  let now = 1_000_000;
  const auth = new AppAuth({
    serverUrl: SERVER_URL,
    store,
    fetch: (request) => server.fetch(request),
    now: () => now,
  });
  return {
    server,
    store,
    auth,
    advance: (ms: number) => {
      now += ms;
    },
  };
}

describe("AppAuth", () => {
  it("signs in and keeps the session", async () => {
    const { auth, store, server } = setup();

    const session = await auth.signIn("bob", server.password, "Pixel 9");

    expect(session).toMatchObject({
      user: "bob",
      role: "viewer",
      accessToken: "access-2",
    });
    expect(store.value).toEqual(session);
    const body = await server.requests[0]!.json();
    expect(body).toEqual({
      user: "bob",
      password: server.password,
      device_name: "Pixel 9",
    });
  });

  it.each([
    [401, "credentials"],
    [429, "rate_limited"],
    [404, "auth_disabled"],
    [500, "server"],
  ] as const)("reports HTTP %i at sign-in as %s", async (status, reason) => {
    const { auth, server } = setup();
    server.signInStatus = status;

    const error = await auth
      .signIn("bob", "pw", "Pixel")
      .catch((e: unknown) => e);

    expect(error).toBeInstanceOf(SignInError);
    expect((error as SignInError).reason).toBe(reason);
  });

  it("reuses a fresh access token without refreshing", async () => {
    const { auth, server } = setup();
    await auth.signIn("bob", server.password, "Pixel");

    await expect(auth.accessToken()).resolves.toBe("access-2");
    expect(server.refreshCount).toBe(0);
  });

  it("refreshes once for concurrent callers when the token is about to expire", async () => {
    const { auth, server, advance } = setup();
    await auth.signIn("bob", server.password, "Pixel");
    advance(56 * 60 * 1000);

    const tokens = await Promise.all([
      auth.accessToken(),
      auth.accessToken(),
      auth.refresh(),
    ]);

    expect(server.refreshCount).toBe(1);
    expect(
      new Set(tokens.map((t) => (typeof t === "string" ? t : t.accessToken))),
    ).toEqual(new Set(["access-3"]));
  });

  it("ends the session when the server refuses the refresh token", async () => {
    const { auth, server, store } = setup();
    await auth.signIn("bob", server.password, "Pixel");
    server.sessions.clear();
    const changes: (StoredSession | null)[] = [];
    auth.onChange((session) => changes.push(session));

    await expect(auth.refresh()).rejects.toThrow(SessionEndedError);
    expect(store.value).toBeNull();
    expect(changes).toEqual([null]);
    await expect(auth.accessToken()).rejects.toThrow(SessionEndedError);
  });

  it("keeps the session when a refresh fails for lack of network", async () => {
    const { auth, server, store } = setup();
    await auth.signIn("bob", server.password, "Pixel");
    server.online = false;

    await expect(auth.refresh()).rejects.toThrow(TypeError);
    expect(store.value).not.toBeNull();
  });

  it("restores a saved session on launch", async () => {
    const { auth: first, server, store } = setup();
    await first.signIn("bob", server.password, "Pixel");

    const relaunched = new AppAuth({
      serverUrl: SERVER_URL,
      store,
      fetch: server.fetch,
    });

    await expect(relaunched.load()).resolves.toMatchObject({ user: "bob" });
  });

  it("signs out on the server and forgets the session", async () => {
    const { auth, server, store } = setup();
    const session = await auth.signIn("bob", server.password, "Pixel");

    expect(await auth.signOut()).toBe(true);

    const request = server.requests.at(-1)!;
    expect(request.method).toBe("DELETE");
    expect(new URL(request.url).pathname).toBe(
      `/api/auth/sessions/${session.sessionId}`,
    );
    expect(request.headers.get("Authorization")).toBe(
      `Bearer ${session.accessToken}`,
    );
    expect(server.sessions.size).toBe(0);
    expect(store.value).toBeNull();
  });

  it("refreshes once to revoke a session after a role change", async () => {
    const { auth, server, store } = setup();
    const session = await auth.signIn("bob", server.password, "Pixel");
    server.role = "admin";
    server.revokedAccessTokens.add(session.accessToken);

    const revoked = await auth.signOut();

    expect(server.sessions.size).toBe(0);
    expect(server.refreshCount).toBe(1);
    expect(server.requests.slice(1).map((r) => r.method)).toEqual([
      "DELETE",
      "POST",
      "DELETE",
    ]);
    expect(revoked).toBe(true);
    expect(store.value).toBeNull();
  });

  it("reports local-only sign-out if the server also rejects the retry", async () => {
    const { auth, server, store } = setup();
    const session = await auth.signIn("bob", server.password, "Pixel");
    server.revokedAccessTokens.add(session.accessToken);
    server.revokedAccessTokens.add("access-3");

    expect(await auth.signOut()).toBe(false);
    expect(server.refreshCount).toBe(1);
    expect(server.sessions.size).toBe(1);
    expect(auth.session).toBeNull();
    expect(store.value).toBeNull();
  });

  it("forgets the session when signing out offline", async () => {
    const { auth, server, store } = setup();
    await auth.signIn("bob", server.password, "Pixel");
    server.online = false;

    expect(await auth.signOut()).toBe(false);

    expect(store.value).toBeNull();
  });

  it("aborts a stalled revocation and finishes local sign-out", async () => {
    const { auth, server, store } = setup();
    await auth.signIn("bob", server.password, "Pixel");
    const fetch = vi
      .spyOn(server, "fetch")
      .mockImplementationOnce(() => new Promise<Response>(() => {}));

    vi.useFakeTimers();
    try {
      const pending = auth.signOut();
      await vi.advanceTimersByTimeAsync(10_000);
      expect(fetch.mock.calls[0]![0].signal.aborted).toBe(true);
      await pending;
      expect(store.value).toBeNull();
      expect(auth.session).toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });

  it.each(["signIn", "refresh"])(
    "ignores a late %s response body after the deadline",
    async (operation) => {
      const { auth, server, store } = setup();
      if (operation === "refresh") {
        await auth.signIn("bob", server.password, "Pixel");
      }
      const original = server.fetch;
      let finish!: () => void;
      const delay = new Promise<void>((resolve) => {
        finish = resolve;
      });
      vi.spyOn(server, "fetch").mockImplementationOnce(async (request) => {
        const response = await original(request);
        const token = await response.json();
        vi.spyOn(response, "json").mockImplementation(() =>
          delay.then(() => token),
        );
        return response;
      });

      vi.useFakeTimers();
      try {
        const pending =
          operation === "refresh"
            ? auth.refresh()
            : auth.signIn("bob", server.password, "Pixel");
        const failed = expect(pending).rejects.toThrow(/timed out/);
        const signedOut = auth.signOut();
        await vi.advanceTimersByTimeAsync(10_000);
        await Promise.all([failed, signedOut]);
        finish();
        await vi.advanceTimersByTimeAsync(0);
        expect(store.value).toBeNull();
        expect(auth.session).toBeNull();
      } finally {
        vi.useRealTimers();
      }
    },
  );

  it.each(["signIn", "refresh"])(
    "sign-out wins over an unfinished %s",
    async (operation) => {
      const { auth, server, store } = setup();
      if (operation === "refresh") {
        await auth.signIn("bob", server.password, "Pixel");
      }
      const pending =
        operation === "refresh"
          ? auth.refresh()
          : auth.signIn("bob", server.password, "Pixel");
      await Promise.all([pending, auth.signOut()]);
      expect(auth.session).toBeNull();
      expect(store.value).toBeNull();
      expect(server.sessions.size).toBe(0);
    },
  );

  it("refreshes an expired access token before revoking the session", async () => {
    const { auth, server, advance } = setup();
    await auth.signIn("bob", server.password, "Pixel");
    advance(61 * 60 * 1000);
    await auth.signOut();
    expect(server.requests.at(-1)?.headers.get("Authorization")).toBe(
      "Bearer access-3",
    );
  });
});
