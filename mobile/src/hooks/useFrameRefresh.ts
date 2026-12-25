import { useFocusEffect } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { AppState } from "react-native";

/** Refresh visible frames without interrupting a slow image download. */
export function useFrameRefresh(intervalMs: number) {
  const [tick, setTick] = useState(() => Date.now());
  const finished = useRef(false);
  const [active, setActive] = useState(AppState.currentState === "active");
  const [focused, setFocused] = useState(false);

  useFocusEffect(
    useCallback(() => {
      setFocused(true);
      return () => setFocused(false);
    }, []),
  );

  useEffect(() => {
    const subscription = AppState.addEventListener("change", (state) =>
      setActive(state === "active"),
    );
    return () => subscription.remove();
  }, []);

  useEffect(() => {
    if (!active || !focused) {
      return;
    }
    const refresh = () => {
      if (finished.current) {
        finished.current = false;
        setTick((previous) => previous + 1);
      }
    };
    refresh();
    const timer = setInterval(refresh, intervalMs);
    return () => clearInterval(timer);
  }, [active, focused, intervalMs]);

  return {
    tick,
    onLoadStart: () => {
      finished.current = false;
    },
    onLoadEnd: () => {
      finished.current = true;
    },
  };
}
