import { baseUrl } from "./baseUrl";
import { ReactNode, useCallback, useEffect, useRef } from "react";
import { FrigateSocket, socketUrl } from "@frigate/client";
import { WsSendContext } from "./wsContext";
import type { Update } from "./wsContext";
import { resetWsStore, wsStore } from "./ws";

function createSocket() {
  return new FrigateSocket({
    url: socketUrl(new URL(baseUrl)),
    store: wsStore,
    // the browser sends Frigate's login cookie with the upgrade request
    createWebSocket: (url) => new WebSocket(url),
  });
}

export function WsProvider({ children }: { children: ReactNode }) {
  // Created during render so sends from children's mount effects, which run
  // before this component's effect, are queued until the socket opens
  const socketRef = useRef<FrigateSocket | null>(null);
  socketRef.current ??= createSocket();

  useEffect(() => {
    const socket = socketRef.current ?? createSocket();
    socketRef.current = socket;
    socket.start();

    return () => {
      socket.stop();
      resetWsStore();
    };
  }, []);

  const send = useCallback((message: Update) => {
    socketRef.current?.send({
      topic: message.topic,
      payload: message.payload,
      retain: message.retain,
    });
  }, []);

  return (
    <WsSendContext.Provider value={send}>{children}</WsSendContext.Provider>
  );
}
