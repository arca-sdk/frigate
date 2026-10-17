import { useFocusEffect } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { AppState } from "react-native";

/**
 * A number that goes up every `intervalMs` while the screen is focused and
 * the app is in the foreground, for refreshing camera frames.
 */
export function useTicker(intervalMs: number): number {
  const [tick, setTick] = useState(() => Date.now());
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
    setTick(Date.now());
    const timer = setInterval(() => setTick(Date.now()), intervalMs);
    return () => clearInterval(timer);
  }, [active, focused, intervalMs]);

  return tick;
}
