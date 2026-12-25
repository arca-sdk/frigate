import { latestFrameUrl } from "@frigate/client";
import { Image } from "expo-image";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { useFrameRefresh } from "../hooks/useFrameRefresh.ts";
import { useMediaHeaders } from "../hooks/useMediaHeaders.ts";
import type { Connection } from "../servers/ServersProvider.tsx";
import { colors, radius } from "../theme.ts";
import { Button, Message } from "./ui.tsx";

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
  const { t } = useTranslation();
  const { headers, error, retry } = useMediaHeaders(connection);
  const { tick, onLoadStart, onLoadEnd } = useFrameRefresh(refreshMs);

  return (
    <View style={[styles.frame, { aspectRatio }]}>
      {headers ? (
        <Image
          style={StyleSheet.absoluteFill}
          source={{
            uri: latestFrameUrl(connection.serverUrl, camera, {
              height,
              cacheKey: tick,
            }),
            headers,
          }}
          contentFit="contain"
          onLoadStart={onLoadStart}
          onLoadEnd={onLoadEnd}
          cachePolicy="none"
          transition={0}
          accessibilityIgnoresInvertColors
        />
      ) : error ? (
        <>
          <Message tone="danger">
            {t("common.loadError", { server: connection.server.name })}
          </Message>
          <Button
            title={t("common.retry")}
            onPress={retry}
            variant="secondary"
          />
        </>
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
