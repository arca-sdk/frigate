import { mediaHeaders } from "@frigate/client";
import { useEffect, useState } from "react";
import type { Connection } from "../servers/ServersProvider.tsx";

// checked this often, so tokens refresh before they expire mid-view
const CHECK_INTERVAL_MS = 60_000;

/**
 * Headers that let image and video components load media from a server.
 * Undefined until the access token is ready, so nothing loads unsigned.
 */
export function useMediaHeaders(connection: Connection) {
  const { auth } = connection;
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [headers, setHeaders] = useState<Record<string, string> | undefined>(
    auth === null ? {} : undefined,
  );

  useEffect(() => {
    setError(false);
    if (auth === null) {
      setHeaders({});
      return;
    }

    let cancelled = false;
    const update = () => {
      mediaHeaders(auth).then(
        (next) => {
          if (!cancelled) {
            setError(false);
            setHeaders((current) =>
              current?.Authorization === next.Authorization ? current : next,
            );
          }
        },
        () => {
          if (!cancelled) {
            setError(true);
            if (!auth.session) {
              setHeaders(undefined);
            }
          }
        },
      );
    };

    update();
    const timer = setInterval(update, CHECK_INTERVAL_MS);
    const unsubscribe = auth.onChange(update);
    return () => {
      cancelled = true;
      clearInterval(timer);
      unsubscribe();
    };
  }, [auth, attempt]);

  return { headers, error, retry: () => setAttempt((n) => n + 1) };
}
