/**
 * A stand-in Frigate for tests: just enough of /api/info and the app sign-in
 * endpoints, following the server's rules for rotating refresh tokens.
 */

import type { AppToken, ServerInfo } from "@frigate/contracts";
import type { SessionStore, StoredSession } from "../auth.ts";
import type { FetchLike } from "../server.ts";

export const SERVER_URL = new URL("https://frigate.example/");

interface Session {
  id: string;
  user: string;
  refreshToken: string;
}

export class FakeFrigate {
  info: ServerInfo | null = {
    api_version: 1,
    api_min_version: 1,
    auth_enabled: true,
  };
  password = "correct horse";
  role = "viewer";
  /** Status to answer sign-in with, instead of checking the password. */
  signInStatus: number | null = null;
  online = true;
  readonly sessions = new Map<string, Session>();
  readonly requests: Request[] = [];
  refreshCount = 0;
  private counter = 0;
  /** Access tokens the server has revoked, as if their session changed. */
  readonly revokedAccessTokens = new Set<string>();

  readonly fetch: FetchLike = async (request) => {
    this.requests.push(request.clone());
    if (!this.online) {
      throw new TypeError("fetch failed");
    }

    const path = new URL(request.url).pathname;
    if (path === "/api/info") {
      return this.info === null
        ? new Response("", { status: 404 })
        : json(this.info);
    }
    if (path === "/api/auth/token" && request.method === "POST") {
      return this.signIn((await request.json()) as Record<string, string>);
    }
    if (path === "/api/auth/token/refresh" && request.method === "POST") {
      return this.refresh((await request.json()) as { refresh_token: string });
    }
    if (!this.authorized(request)) {
      return new Response("", { status: 401 });
    }
    const sessionPath = /^\/api\/auth\/sessions\/(.+)$/.exec(path);
    if (sessionPath && request.method === "DELETE") {
      this.sessions.delete(sessionPath[1]!);
      return json({ success: true, message: "Signed out" });
    }
    return json({ path });
  };

  private authorized(request: Request): boolean {
    const token = request.headers.get("Authorization")?.replace(/^Bearer /, "");
    return (
      token !== undefined &&
      token.startsWith("access-") &&
      !this.revokedAccessTokens.has(token)
    );
  }

  private signIn(body: Record<string, string>): Response {
    if (this.signInStatus !== null) {
      return new Response("{}", { status: this.signInStatus });
    }
    if (body.password !== this.password) {
      return new Response('{"message":"Login failed"}', { status: 401 });
    }
    const session: Session = {
      id: `session-${++this.counter}`,
      user: body.user!,
      refreshToken: "",
    };
    this.sessions.set(session.id, session);
    return json(this.issue(session));
  }

  private refresh(body: { refresh_token: string }): Response {
    this.refreshCount++;
    const session = [...this.sessions.values()].find(
      (candidate) => candidate.refreshToken === body.refresh_token,
    );
    if (!session) {
      return new Response('{"message":"Sign in again"}', { status: 401 });
    }
    return json(this.issue(session));
  }

  private issue(session: Session): AppToken {
    const n = ++this.counter;
    session.refreshToken = `refresh-${n}`;
    return {
      access_token: `access-${n}`,
      token_type: "Bearer",
      expires_in: 3600,
      refresh_token: session.refreshToken,
      session_id: session.id,
      user: session.user,
      role: this.role,
    };
  }
}

export class MemoryStore implements SessionStore {
  value: StoredSession | null = null;

  async load() {
    return this.value;
  }

  async save(session: StoredSession) {
    this.value = session;
  }

  async clear() {
    this.value = null;
  }
}

function json(body: unknown): Response {
  return new Response(JSON.stringify(body), {
    headers: { "Content-Type": "application/json" },
  });
}
