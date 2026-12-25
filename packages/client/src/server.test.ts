import { describe, expect, it } from "vitest";
import {
  checkCompatibility,
  fetchServerInfo,
  InvalidServerUrlError,
  normalizeServerUrl,
  NotFrigateError,
  ServerUnreachableError,
} from "./server.ts";
import { FakeFrigate, SERVER_URL } from "./test/fakeServer.ts";

describe("normalizeServerUrl", () => {
  it.each([
    ["frigate.local:8971", "https://frigate.local:8971/"],
    [
      "  https://k3m9.example-tunnels.net  ",
      "https://k3m9.example-tunnels.net/",
    ],
    ["http://192.168.1.20:5000/api/", "http://192.168.1.20:5000/"],
    [
      "https://frigate.tail1234.ts.net/review?id=1#x",
      "https://frigate.tail1234.ts.net/review/",
    ],
    ["https://home.example/frigate", "https://home.example/frigate/"],
    ["https://user:secret@home.example/", "https://home.example/"],
  ])("%s becomes %s", (input, expected) => {
    expect(normalizeServerUrl(input).toString()).toBe(expected);
  });

  it.each(["", "ftp://files.example", "https://", "not a url at all"])(
    "refuses %j",
    (input) => {
      expect(() => normalizeServerUrl(input)).toThrow(InvalidServerUrlError);
    },
  );
});

describe("fetchServerInfo", () => {
  it("returns what the server supports", async () => {
    const server = new FakeFrigate();

    await expect(fetchServerInfo(SERVER_URL, server.fetch)).resolves.toEqual({
      api_version: 1,
      api_min_version: 1,
      auth_enabled: true,
    });
  });

  it("reads a server without /info as one that predates apps", async () => {
    const server = new FakeFrigate();
    server.info = null;

    await expect(fetchServerInfo(SERVER_URL, server.fetch)).resolves.toBeNull();
  });

  it("tells an unreachable server from something that isn't Frigate", async () => {
    const offline = new FakeFrigate();
    offline.online = false;
    const webPage = async () =>
      new Response("<html>hello</html>", { status: 200 });

    await expect(fetchServerInfo(SERVER_URL, offline.fetch)).rejects.toThrow(
      ServerUnreachableError,
    );
    await expect(fetchServerInfo(SERVER_URL, webPage)).rejects.toThrow(
      NotFrigateError,
    );
  });
});

describe("checkCompatibility", () => {
  const info = (api_version: number, api_min_version: number) => ({
    api_version,
    api_min_version,
    auth_enabled: true,
  });

  it("accepts an app version inside the server's range", () => {
    expect(checkCompatibility(info(3, 1), 2)).toEqual({ compatible: true });
  });

  it("asks for a server update when the app is newer", () => {
    expect(checkCompatibility(info(1, 1), 2)).toEqual({
      compatible: false,
      update: "server",
    });
    expect(checkCompatibility(null, 1)).toEqual({
      compatible: false,
      update: "server",
    });
  });

  it("asks for an app update when the server dropped its version", () => {
    expect(checkCompatibility(info(4, 3), 2)).toEqual({
      compatible: false,
      update: "app",
    });
  });
});
