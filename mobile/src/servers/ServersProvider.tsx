import {
  AppAuth,
  createApi,
  type FrigateApi,
  type StoredSession,
} from "@frigate/client";
import * as SecureStore from "expo-secure-store";
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Alert } from "react-native";
import i18n from "../i18n.ts";
import {
  createServerUpdater,
  type KeyValueStore,
  loadServers,
  type SavedServer,
  sessionStoreFor,
  withServer,
} from "./registry.ts";

/** One server the app talks to, ready for API calls. */
export interface Connection {
  server: SavedServer;
  serverUrl: URL;
  /** Null when the server doesn't require sign-in. */
  auth: AppAuth | null;
  api: FrigateApi;
}

interface ServersContextValue {
  ready: boolean;
  connections: Connection[];
  /** Servers whose sign-in ended; they need the user to sign in again. */
  signedOut: ReadonlySet<string>;
  /**
   * The server's AppAuth, also for one that isn't saved yet, so it can sign
   * in before it's saved.
   */
  authFor(serverId: string, serverUrl: URL): AppAuth;
  saveServer(server: SavedServer): Promise<void>;
  removeServer(serverId: string): Promise<void>;
}

export const keychain: KeyValueStore = {
  getItem: (key) => SecureStore.getItemAsync(key),
  setItem: (key, value) => SecureStore.setItemAsync(key, value),
  deleteItem: (key) => SecureStore.deleteItemAsync(key),
};

const ServersContext = createContext<ServersContextValue | null>(null);

export function ServersProvider({ children }: { children: ReactNode }) {
  const [servers, setServers] = useState<SavedServer[] | null>(null);
  const [signedOut, setSignedOut] = useState<ReadonlySet<string>>(new Set());

  // One AppAuth per server for the life of the app. Refreshing replaces the
  // refresh token, so two instances refreshing one session at once would
  // leave one of them holding a token the server no longer accepts.
  const auths = useRef(new Map<string, AppAuth>());

  const authFor = useCallback((serverId: string, serverUrl: URL) => {
    const key = `${serverId}@${serverUrl.toString()}`;
    let auth = auths.current.get(key);
    if (auth === undefined) {
      auth = new AppAuth({
        serverUrl,
        store: sessionStoreFor(keychain, serverId),
      });
      auths.current.set(key, auth);
    }
    return auth;
  }, []);

  useEffect(() => {
    void loadServers(keychain).then(setServers);
  }, []);

  const connections = useMemo(
    () =>
      (servers ?? []).map((server): Connection => {
        const serverUrl = new URL(server.url);
        const auth = server.authEnabled ? authFor(server.id, serverUrl) : null;
        return { server, serverUrl, auth, api: createApi({ serverUrl, auth }) };
      }),
    [servers, authFor],
  );

  // Follow each server's session, so a sign-out from Frigate's settings or a
  // password change shows up as "sign in again" instead of failing requests.
  useEffect(() => {
    const mark = (serverId: string, session: StoredSession | null) =>
      setSignedOut((current) => {
        if ((session === null) === current.has(serverId)) {
          return current;
        }
        const next = new Set(current);
        if (session === null) {
          next.add(serverId);
        } else {
          next.delete(serverId);
        }
        return next;
      });

    const unsubscribers = connections.map(({ server, auth }) => {
      if (auth === null) {
        return () => undefined;
      }
      void auth.load().then((session) => mark(server.id, session));
      return auth.onChange((session) => mark(server.id, session));
    });
    return () => unsubscribers.forEach((unsubscribe) => unsubscribe());
  }, [connections]);

  const updateServers = useMemo(
    () =>
      createServerUpdater(
        keychain,
        async (server) => {
          if (server.authEnabled) {
            const revoked = await authFor(
              server.id,
              new URL(server.url),
            ).signOut();
            if (!revoked) {
              Alert.alert(
                i18n.t("settings.signOutUnconfirmed.title"),
                i18n.t("settings.signOutUnconfirmed.message", {
                  server: server.name,
                }),
              );
            }
          }
          auths.current.delete(`${server.id}@${server.url}`);
        },
        setServers,
      ),
    [authFor],
  );

  const saveServer = useCallback(
    (server: SavedServer) =>
      updateServers((current) => withServer(current, server)),
    [updateServers],
  );

  const removeServer = useCallback(
    (serverId: string) =>
      updateServers((current) => current.filter((s) => s.id !== serverId)),
    [updateServers],
  );

  const value = useMemo<ServersContextValue>(
    () => ({
      ready: servers !== null,
      connections,
      signedOut,
      authFor,
      saveServer,
      removeServer,
    }),
    [servers, connections, signedOut, authFor, saveServer, removeServer],
  );

  return (
    <ServersContext.Provider value={value}>{children}</ServersContext.Provider>
  );
}

export function useServers(): ServersContextValue {
  const value = useContext(ServersContext);
  if (value === null) {
    throw new Error("useServers must be used inside ServersProvider");
  }
  return value;
}

/** Connections the user is signed in to. */
export function useActiveConnections(): Connection[] {
  const { connections, signedOut } = useServers();
  return useMemo(
    () => connections.filter((c) => !signedOut.has(c.server.id)),
    [connections, signedOut],
  );
}
