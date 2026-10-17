import { describe, expect, it } from "vitest";
import { createApi } from "./api.ts";
import { AppAuth, SessionEndedError } from "./auth.ts";
import { FakeFrigate, MemoryStore, SERVER_URL } from "./test/fakeServer.ts";

async function signedIn() {
  const server = new FakeFrigate();
  const auth = new AppAuth({
    serverUrl: SERVER_URL,
    store: new MemoryStore(),
    fetch: server.fetch,
  });
  await auth.signIn("bob", server.password, "Pixel");
  const api = createApi({ serverUrl: SERVER_URL, auth, fetch: server.fetch });
  return { server, auth, api };
}

describe("createApi", () => {
  it("calls the API under /api with the access token", async () => {
    const { server, api } = await signedIn();

    const { data } = await api.GET("/profile");

    expect(data).toEqual({ path: "/api/profile" });
    const request = server.requests.at(-1)!;
    expect(request.headers.get("Authorization")).toBe("Bearer access-2");
    expect(request.headers.get("X-CSRF-TOKEN")).toBe("1");
  });

  it("refreshes and retries once when the token is refused", async () => {
    const { server, api } = await signedIn();
    server.revokedAccessTokens.add("access-2");

    const { response } = await api.POST("/reviews/viewed", {
      body: { ids: ["a"], reviewed: true },
    });

    expect(response.status).toBe(200);
    expect(server.refreshCount).toBe(1);
    const retry = server.requests.at(-1)!;
    expect(retry.headers.get("Authorization")).toBe("Bearer access-3");
    await expect(retry.json()).resolves.toEqual({ ids: ["a"], reviewed: true });
  });

  it("reports a session that ended", async () => {
    const { server, api } = await signedIn();
    server.revokedAccessTokens.add("access-2");
    server.sessions.clear();

    await expect(api.GET("/profile")).rejects.toThrow(SessionEndedError);
  });

  it("sends no token to a server with sign-in turned off", async () => {
    const server = new FakeFrigate();
    const api = createApi({
      serverUrl: SERVER_URL,
      auth: null,
      fetch: server.fetch,
    });

    await api.GET("/profile");

    expect(server.requests.at(-1)!.headers.has("Authorization")).toBe(false);
  });
});
