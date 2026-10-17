import { latestFrameUrl } from "@frigate/client";
import { Image } from "expo-image";
import { StyleSheet, View } from "react-native";
import { useMediaHeaders } from "../hooks/useMediaHeaders.ts";
import { useTicker } from "../hooks/useTicker.ts";
import type { Connection } from "../servers/ServersProvider.tsx";
import { colors, radius } from "../theme.ts";

/**
 * A camera's latest frame, fetched again every `refreshMs` while visible.
 * The previous frame stays up until the next one has loaded.
 */
export function LatestFrame({
  connection,
  camera,
  aspectRatio,
  height,
  refreshMs,
}: {
  connection: Connection;
  camera: string;
  aspectRatio: number;
  /** Pixel height to ask the server for. */
  height: number;
  refreshMs: number;
}) {
  const headers = useMediaHeaders(connection);
  const tick = useTicker(refreshMs);

  return (
    <View style={[styles.frame, { aspectRatio }]}>
      {headers ? (
        <Image
          style={StyleSheet.absoluteFill}
          source={{
            uri: latestFrameUrl(connection.serverUrl, camera, {
              height,
              cacheKey: Math.floor(tick / refreshMs),
            }),
            headers,
          }}
          contentFit="contain"
          cachePolicy="none"
          transition={0}
          accessibilityIgnoresInvertColors
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    width: "100%",
    backgroundColor: colors.card,
    borderRadius: radius.sm,
    overflow: "hidden",
  },
});
