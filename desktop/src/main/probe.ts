/** Checking that an address is a Frigate server before saving it. */

import { createHash } from "node:crypto";
import type { IncomingMessage } from "node:http";
import https from "node:https";
import { isIP } from "node:net";
import tls from "node:tls";

import { net, session } from "electron";

import type { CertificateInfo } from "../shared/types";
import { bareHostname } from "./serverUrl";

const PROBE_TIMEOUT_MS = 10_000;
/** The answers are tiny JSON objects; anything bigger isn't Frigate. */
const MAX_BODY_BYTES = 64 * 1024;
/** Frigate serves this without sign-in on every port, for its login page. */
const LOGIN_INFO_PATH = "api/auth/first_time_login";

export type ProbeResult =
  | { kind: "ok"; loginRequired: boolean; pinnedFingerprint: string | null }
  | { kind: "rejected"; reason: "internal_port" | "not_frigate" }
  | { kind: "redirected"; address: string }
  | { kind: "unreachable"; error: string }
  | { kind: "untrusted_certificate"; certificate: CertificateInfo };

type ProfileResult =
  | { kind: "ok"; loginRequired: boolean }
  | { kind: "rejected"; reason: "internal_port" | "not_frigate" };

/** True for Frigate's answer to GET api/auth/first_time_login. */
export function isFrigateLoginInfo(status: number, body: unknown): boolean {
  return (
    status === 200 &&
    typeof body === "object" &&
    body !== null &&
    typeof (body as Record<string, unknown>).admin_first_time_login ===
      "boolean"
  );
}

/** Interpret GET api/profile made without signing in. */
export function interpretProfile(status: number, body: unknown): ProfileResult {
  if (status === 401) {
    return { kind: "ok", loginRequired: true };
  }

  if (status === 200 && typeof body === "object" && body !== null) {
    const { username, role } = body as Record<string, unknown>;

    // The internal port answers every request as an anonymous admin, even on
    // a port number other than 5000.
    if (username === "anonymous" && role === "admin") {
      return { kind: "rejected", reason: "internal_port" };
    }

    // With auth off, Frigate lets everyone in as "viewer" or the proxy's user.
    if (typeof username === "string") {
      return { kind: "ok", loginRequired: false };
    }
  }

  return { kind: "rejected", reason: "not_frigate" };
}

/**
 * Ask the server, as a signed-out visitor, whether it's Frigate and whether
 * it requires sign-in.
 *
 * A single in-memory partition handles ordinary requests. It never gets
 * credentials or certificate exceptions, even when several checks overlap.
 */
export async function probeServer(
  url: string,
  trustedFingerprint: string | null,
): Promise<ProbeResult> {
  const probeSession = session.fromPartition("probe", { cache: false });
  const loginInfo = await get(
    probeSession,
    url,
    LOGIN_INFO_PATH,
    trustedFingerprint,
  );

  if ("kind" in loginInfo) {
    return loginInfo;
  }

  if ("address" in loginInfo) {
    return loginInfo.address
      ? { kind: "redirected", address: loginInfo.address }
      : { kind: "rejected", reason: "not_frigate" };
  }

  if (!isFrigateLoginInfo(loginInfo.status, loginInfo.body)) {
    return { kind: "rejected", reason: "not_frigate" };
  }

  const profile = await get(
    probeSession,
    url,
    "api/profile",
    trustedFingerprint,
  );

  if ("kind" in profile) {
    return profile;
  }

  if ("address" in profile) {
    return { kind: "rejected", reason: "not_frigate" };
  }

  const result = interpretProfile(profile.status, profile.body);

  if (result.kind === "rejected") {
    return result;
  }

  return {
    ...result,
    pinnedFingerprint:
      loginInfo.pinned || profile.pinned ? trustedFingerprint : null,
  };
}

type GetResult =
  | { status: number; body: unknown; pinned: boolean }
  | { address: string | null }
  | { kind: "unreachable"; error: string }
  | { kind: "untrusted_certificate"; certificate: CertificateInfo };

/** Use Chromium's trust store and proxy settings first, without following redirects. */
async function get(
  probeSession: Electron.Session,
  baseUrl: string,
  path: string,
  trustedFingerprint: string | null,
): Promise<GetResult> {
  const target = `${baseUrl}${path}`;
  const result = await new Promise<GetResult>((resolve) => {
    const request = net.request({
      url: target,
      session: probeSession,
      credentials: "omit",
      redirect: "manual",
    });
    const timeout = setTimeout(() => {
      request.abort();
      resolve({ kind: "unreachable", error: "timed out" });
    }, PROBE_TIMEOUT_MS);
    const finish = (result: GetResult) => {
      clearTimeout(timeout);
      resolve(result);
    };
    request.on("redirect", (_status, _method, location) => {
      request.abort();
      finish({ address: redirectSuggestion(target, location, path, baseUrl) });
    });
    request.on("response", (response) => {
      readBody(response, false, finish, () => request.abort());
    });
    request.on("error", (error) =>
      finish({ kind: "unreachable", error: error.message }),
    );
    request.end();
  });

  if (
    !("kind" in result) ||
    result.kind !== "unreachable" ||
    !target.startsWith("https:") ||
    !/^net::ERR_CERT_(AUTHORITY_INVALID|COMMON_NAME_INVALID|DATE_INVALID)$/.test(
      result.error,
    )
  ) {
    return result;
  }

  // Never bypass an outbound proxy to inspect a certificate.
  const proxy = await probeSession.resolveProxy(target).catch(() => null);
  if (proxy !== "DIRECT") {
    return result;
  }
  return getWithPin(baseUrl, path, trustedFingerprint);
}

/**
 * Chromium caches both accepted and rejected certificates per session.
 * For a direct connection it rejected, inspect a fresh TLS socket and only
 * give that same socket to HTTP after checking the exact user-approved pin.
 */
function getWithPin(
  baseUrl: string,
  path: string,
  trustedFingerprint: string | null,
): Promise<GetResult> {
  const target = new URL(path, baseUrl);
  const host = bareHostname(target.hostname);

  return new Promise((resolve) => {
    const socket = tls.connect({
      host,
      port: Number(target.port || 443),
      servername: isIP(host) ? undefined : host,
      // Authentication here is by the leaf fingerprint below. No HTTP bytes
      // are sent while the certificate is unknown.
      rejectUnauthorized: false,
    });
    const timeout = setTimeout(() => {
      finish({ kind: "unreachable", error: "timed out" });
    }, PROBE_TIMEOUT_MS);
    const finish = (result: GetResult) => {
      clearTimeout(timeout);
      socket.destroy();
      resolve(result);
    };
    const failed = (error: Error) =>
      finish({ kind: "unreachable", error: error.message });
    socket.on("error", failed);
    socket.once("secureConnect", () => {
      const peer = socket.getPeerCertificate();
      if (!peer?.raw) {
        finish({ kind: "unreachable", error: "No peer certificate" });
        return;
      }
      const fingerprint =
        "sha256/" + createHash("sha256").update(peer.raw).digest("base64");
      if (fingerprint !== trustedFingerprint) {
        finish({
          kind: "untrusted_certificate",
          certificate: {
            fingerprint,
            subjectName: String(peer.subject?.CN ?? ""),
            issuerName: String(peer.issuer?.CN ?? ""),
            validStart: Date.parse(peer.valid_from) / 1000,
            validExpiry: Date.parse(peer.valid_to) / 1000,
          },
        });
        return;
      }

      const request = https.get(
        target,
        { createConnection: () => socket },
        (response) => {
          const location = response.headers.location;
          if (
            location &&
            [301, 302, 303, 307, 308].includes(response.statusCode ?? 0)
          ) {
            finish({
              address: redirectSuggestion(target.href, location, path, baseUrl),
            });
            return;
          }
          readBody(response, true, finish, () => socket.destroy());
        },
      );
      request.on("error", failed);
    });
  });
}

function readBody(
  response: Electron.IncomingMessage | IncomingMessage,
  pinned: boolean,
  finish: (result: GetResult) => void,
  abort: () => void,
): void {
  const chunks: Buffer[] = [];
  const status = response.statusCode ?? 0;
  let size = 0;

  response.on("data", (chunk: Buffer) => {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) {
      finish({ status, body: null, pinned });
      abort();
      return;
    }
    chunks.push(chunk);
  });
  response.on("end", () => {
    finish({ status, body: parseJson(Buffer.concat(chunks)), pinned });
  });
  response.on("error", (error: Error) =>
    finish({ kind: "unreachable", error: error.message }),
  );
}

/**
 * The base address a redirect points to, e.g. the https:// version of an
 * http:// address. Null when it leads somewhere else on the same server or
 * to a page that isn't the same API path, such as a proxy's sign-in page.
 */
export function redirectSuggestion(
  requestUrl: string,
  location: string,
  path: string,
  baseUrl: string,
): string | null {
  let resolved: URL;

  try {
    resolved = new URL(location, requestUrl);
  } catch {
    return null;
  }

  resolved.search = "";
  resolved.hash = "";
  const address = resolved.toString();

  if (!address.endsWith(`/${path}`)) {
    return null;
  }

  const suggestion = address.slice(0, -path.length);

  return suggestion === baseUrl ? null : suggestion;
}

function parseJson(data: Buffer): unknown {
  try {
    return JSON.parse(data.toString("utf8"));
  } catch {
    return null;
  }
}
