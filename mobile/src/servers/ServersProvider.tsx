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
  useState,
} from "react";
import {
  type KeyValueStore,
  loadServers,
  type SavedServer,
  saveServers,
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
  /** An AppAuth for a server that isn't saved yet, to sign in before saving. */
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

function connect(server: SavedServer): Connection {
  const serverUrl = new URL(server.url);
  const auth = server.authEnabled
    ? new AppAuth({ serverUrl, store: sessionStoreFor(keychain, server.id) })
    : null;
  return { server, serverUrl, auth, api: createApi({ serverUrl, auth }) };
}

export function ServersProvider({ children }: { children: ReactNode }) {
  const [servers, setServers] = useState<SavedServer[] | null>(null);
  const [signedOut, setSignedOut] = useState<ReadonlySet<string>>(new Set());

  useEffect(() => {
    void loadServers(keychain).then(setServers);
  }, []);

  const connections = useMemo(() => (servers ?? []).map(connect), [servers]);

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

  const authFor = useCallback(
    (serverId: string, serverUrl: URL) =>
      new AppAuth({ serverUrl, store: sessionStoreFor(keychain, serverId) }),
    [],
  );

  const saveServer = useCallback(
    async (server: SavedServer) => {
      const next = withServer(servers ?? [], server);
      await saveServers(keychain, next);
      setServers(next);
    },
    [servers],
  );

  const removeServer = useCallback(
    async (serverId: string) => {
      const connection = connections.find((c) => c.server.id === serverId);
      await connection?.auth?.signOut();
      const next = (servers ?? []).filter((s) => s.id !== serverId);
      await saveServers(keychain, next);
      setServers(next);
    },
    [connections, servers],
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
