/**
 * App sign-in: one password sign-in, then refresh tokens for as long as the
 * app keeps being used.
 *
 * The server replaces the refresh token on every refresh, so refreshes must
 * never overlap: two at once would leave the app holding a token the server
 * has already replaced. AppAuth sends one at a time and shares the result.
 */

import type { AppToken } from "@frigate/contracts";
import { defaultFetch, type FetchLike, serverPath } from "./server.ts";

/** What an app keeps between launches, in secure storage. */
export interface StoredSession {
  sessionId: string;
  user: string;
  role: string;
  refreshToken: string;
  accessToken: string;
  /** Milliseconds since the epoch. */
  accessTokenExpiresAt: number;
}

/** Secure storage for one server's session, such as the device keychain. */
export interface SessionStore {
  load(): Promise<StoredSession | null>;
  save(session: StoredSession): Promise<void>;
  clear(): Promise<void>;
}

export type SignInFailure =
  /** Wrong username or password. */
  | "credentials"
  /** Too many failed attempts from this address; wait and retry. */
  | "rate_limited"
  /** The server has sign-in turned off, so no sign-in is needed. */
  | "auth_disabled"
  | "server";

export class SignInError extends Error {
  constructor(
    readonly reason: SignInFailure,
    readonly status: number,
  ) {
    super(`Sign-in failed: ${reason} (HTTP ${status})`);
    this.name = "SignInError";
  }
}

/** The session ended on the server; the app has to sign in again. */
export class SessionEndedError extends Error {
  constructor() {
    super("Signed out; sign in again");
    this.name = "SessionEndedError";
  }
}

export interface AppAuthOptions {
  serverUrl: URL;
  store: SessionStore;
  fetch?: FetchLike;
  now?: () => number;
  /** Refresh this long before the access token expires. */
  refreshMarginMs?: number;
}

type Listener = (session: StoredSession | null) => void;

const DEFAULT_REFRESH_MARGIN_MS = 5 * 60 * 1000;
const AUTH_REQUEST_TIMEOUT_MS = 10_000;

// Only fetch and read the body inside the deadline. Even if a transport
// ignores cancellation, a late result must never reach the session store.
async function withAuthDeadline<T>(
  request: (signal: AbortSignal) => Promise<T>,
): Promise<T> {
  const controller = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;
  const deadline = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      reject(new Error("Authentication request timed out"));
      controller.abort();
    }, AUTH_REQUEST_TIMEOUT_MS);
  });
  try {
    return await Promise.race([request(controller.signal), deadline]);
  } finally {
    clearTimeout(timer);
  }
}

function signInFailure(status: number): SignInFailure {
  switch (status) {
    case 401:
      return "credentials";
    case 404:
      return "auth_disabled";
    case 429:
      return "rate_limited";
    default:
      return "server";
  }
}

export class AppAuth {
  private current: StoredSession | null = null;
  private loaded = false;
  private refreshing: Promise<StoredSession> | null = null;
  private changes = Promise.resolve();
  private readonly listeners = new Set<Listener>();
  private readonly fetchImpl: FetchLike;
  private readonly now: () => number;
  private readonly refreshMarginMs: number;

  constructor(private readonly options: AppAuthOptions) {
    this.fetchImpl = options.fetch ?? defaultFetch;
    this.now = options.now ?? Date.now;
    this.refreshMarginMs = options.refreshMarginMs ?? DEFAULT_REFRESH_MARGIN_MS;
  }

  get session(): StoredSession | null {
    return this.current;
  }

  /** Read the saved session, if any. Safe to call more than once. */
  async load(): Promise<StoredSession | null> {
    if (!this.loaded) {
      const stored = await this.options.store.load();
      if (!this.loaded) {
        this.current = stored;
        this.loaded = true;
      }
    }
    return this.current;
  }

  onChange(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  // Keep network responses and keychain writes in order, so a pending
  // sign-in or refresh can't restore a session after sign-out.
  private change<T>(operation: () => Promise<T>): Promise<T> {
    const result = this.changes.then(operation);
    this.changes = result.then(
      () => undefined,
      () => undefined,
    );
    return result;
  }

  signIn(
    user: string,
    password: string,
    deviceName: string,
  ): Promise<StoredSession> {
    return this.change(async () => {
      const response = await this.post("api/auth/token", {
        user,
        password,
        device_name: deviceName,
      });
      if (!response.ok) {
        throw new SignInError(signInFailure(response.status), response.status);
      }
      return this.accept(response.token);
    });
  }

  /** A valid access token, refreshed first when it is about to expire. */
  async accessToken(): Promise<string> {
    const session = await this.load();
    if (session === null) {
      throw new SessionEndedError();
    }
    if (session.accessTokenExpiresAt - this.refreshMarginMs > this.now()) {
      return session.accessToken;
    }
    return (await this.refresh()).accessToken;
  }

  /**
   * Trade the refresh token for new tokens now, for example after a request
   * was refused because the user's role changed. Concurrent calls share one
   * refresh.
   */
  refresh(): Promise<StoredSession> {
    this.refreshing ??= this.change(() => this.doRefresh()).finally(() => {
      this.refreshing = null;
    });
    return this.refreshing;
  }

  /** Forget the session. Returns false if server revocation couldn't be confirmed. */
  signOut(): Promise<boolean> {
    return this.change(() => this.doSignOut());
  }

  private async doSignOut(): Promise<boolean> {
    const session = await this.load();
    if (session === null) {
      return true;
    }

    const url = serverPath(
      this.options.serverUrl,
      `api/auth/sessions/${session.sessionId}`,
    );
    const revoke = (accessToken: string) =>
      withAuthDeadline((signal) =>
        this.fetchImpl(
          new Request(url, {
            method: "DELETE",
            signal,
            headers: {
              Authorization: `Bearer ${accessToken}`,
              "X-CSRF-TOKEN": "1",
            },
          }),
        ),
      );

    try {
      let response =
        session.accessTokenExpiresAt > this.now()
          ? await revoke(session.accessToken)
          : null;
      // A role change invalidates an otherwise unexpired token. Refresh once
      // inside the current operation without saving or publishing new tokens.
      if (response === null || response.status === 401) {
        const refreshed = await this.requestRefresh(session);
        if (!refreshed.ok) {
          return false;
        }
        response = await revoke(refreshed.token.access_token);
      }
      return response.ok || response.status === 404;
    } catch {
      return false;
    } finally {
      await this.end();
    }
  }

  private requestRefresh(session: StoredSession) {
    return this.post("api/auth/token/refresh", {
      refresh_token: session.refreshToken,
    });
  }

  private async doRefresh(): Promise<StoredSession> {
    const session = await this.load();
    if (session === null) {
      throw new SessionEndedError();
    }

    const response = await this.requestRefresh(session);
    if (!response.ok) {
      if (response.status === 401 || response.status === 404) {
        await this.end();
        throw new SessionEndedError();
      }
      throw new Error(
        `Refreshing the session failed (HTTP ${response.status})`,
      );
    }
    return this.accept(response.token);
  }

  private post(
    path: string,
    body: unknown,
  ): Promise<{ ok: true; token: AppToken } | { ok: false; status: number }> {
    return withAuthDeadline(async (signal) => {
      const response = await this.fetchImpl(
        new Request(serverPath(this.options.serverUrl, path), {
          method: "POST",
          signal,
          headers: {
            "Content-Type": "application/json",
            "X-CSRF-TOKEN": "1",
          },
          body: JSON.stringify(body),
        }),
      );
      if (!response.ok) {
        return { ok: false, status: response.status };
      }
      return { ok: true, token: (await response.json()) as AppToken };
    });
  }

  private async accept(token: AppToken): Promise<StoredSession> {
    const session: StoredSession = {
      sessionId: token.session_id,
      user: token.user,
      role: token.role,
      refreshToken: token.refresh_token,
      accessToken: token.access_token,
      accessTokenExpiresAt: this.now() + token.expires_in * 1000,
    };
    await this.options.store.save(session);
    this.current = session;
    this.loaded = true;
    this.emit();
    return session;
  }

  private async end(): Promise<void> {
    await this.options.store.clear();
    this.current = null;
    this.loaded = true;
    this.emit();
  }

  private emit() {
    for (const listener of [...this.listeners]) {
      listener(this.current);
    }
  }
}
