import { recordingPlaylistUrl } from "@frigate/client";
import type { ReviewSegment } from "@frigate/contracts";
import { useEvent } from "expo";
import { Stack, useLocalSearchParams } from "expo-router";
import { useVideoPlayer, VideoView } from "expo-video";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { mutate } from "swr";
import { cameraLabel, reviewLabels } from "../../../src/cameras.ts";
import { Button, Message } from "../../../src/components/ui.tsx";
import { formatDateTime } from "../../../src/format.ts";
import { useMediaHeaders } from "../../../src/hooks/useMediaHeaders.ts";
import {
  markReviewed,
  useConfig,
  useReview,
} from "../../../src/hooks/useServerData.ts";
import {
  type Connection,
  useServers,
} from "../../../src/servers/ServersProvider.tsx";
import { colors, radius, spacing } from "../../../src/theme.ts";

// seconds of recording kept before and after an item, as the web app does
const REVIEW_PADDING = 4;

export default function ReviewItemScreen() {
  const { serverId, reviewId } = useLocalSearchParams<{
    serverId: string;
    reviewId: string;
  }>();
  const { t } = useTranslation();
  const { connections, ready } = useServers();
  const connection = connections.find((c) => c.server.id === serverId);

  if (!connection && ready) {
    return <Message tone="danger">{t("common.serverNotFound")}</Message>;
  }
  if (!connection) {
    return <ActivityIndicator style={styles.loading} color={colors.text} />;
  }
  return (
    <ReviewItem key={serverId} connection={connection} reviewId={reviewId} />
  );
}

function ReviewItem({
  connection,
  reviewId,
}: {
  connection: Connection;
  reviewId: string;
}) {
  const { t } = useTranslation();
  const review = useReview(connection, reviewId);
  const config = useConfig(connection);
  const { headers, error, retry } = useMediaHeaders(connection);

  // opening an item reviews it, as in the web app
  useEffect(() => {
    markReviewed(connection, [reviewId]).then(
      () =>
        mutate(
          (key) =>
            Array.isArray(key) &&
            (key[0] === "all-reviews" ||
              (key[0] === connection.server.id && key[2] === "review")),
        ),
      () => undefined,
    );
  }, [connection, reviewId]);

  if (review.error) {
    return (
      <View style={styles.content}>
        <Message tone="danger">{t("review.notFound")}</Message>
      </View>
    );
  }
  if (!headers && error) {
    return (
      <View style={styles.content}>
        <Message tone="danger">
          {t("common.loadError", { server: connection.server.name })}
        </Message>
        <Button title={t("common.retry")} onPress={retry} />
      </View>
    );
  }
  if (!review.data || !headers) {
    return <ActivityIndicator style={styles.loading} color={colors.text} />;
  }

  const item = review.data;
  const camera = config.data?.cameras[item.camera];
  const label = cameraLabel(item.camera, camera?.friendly_name);
  const metadata = item.data.metadata;
  const title = typeof metadata?.title === "string" ? metadata.title : null;
  const scene = typeof metadata?.scene === "string" ? metadata.scene : null;

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: label }} />
      <Recording
        key={item.id}
        connection={connection}
        item={item}
        headers={headers}
      />
      <View style={styles.details}>
        <Text style={[styles.title, title === null && styles.capitalized]}>
          {title ?? reviewLabels(item.data).join(", ")}
        </Text>
        <Text style={styles.detail}>{formatDateTime(item.start_time)}</Text>
        {item.data.zones.length > 0 ? (
          <Text style={styles.detail}>
            {t("review.zones", {
              zones: item.data.zones.join(", ").replaceAll("_", " "),
            })}
          </Text>
        ) : null}
        {scene ? <Text style={styles.scene}>{scene}</Text> : null}
      </View>
    </ScrollView>
  );
}

function Recording({
  connection,
  item,
  headers,
}: {
  connection: Connection;
  item: ReviewSegment;
  headers: Record<string, string>;
}) {
  const { t } = useTranslation();
  // Player status changes rerender this component. Keep the playlist URL
  // stable until the server reports the actual end of an ongoing review.
  const [openedAt] = useState(() => Date.now() / 1000);
  const end = item.end_time ?? openedAt;
  const player = useVideoPlayer(
    {
      uri: recordingPlaylistUrl(
        connection.serverUrl,
        item.camera,
        item.start_time - REVIEW_PADDING,
        end + REVIEW_PADDING,
      ),
      contentType: "hls",
      // sent with the playlist and every segment
      headers,
    },
    (created) => {
      created.play();
    },
  );
  const { status } = useEvent(player, "statusChange", {
    status: player.status,
  });

  return (
    <View style={styles.video}>
      <VideoView
        style={StyleSheet.absoluteFill}
        player={player}
        nativeControls
        contentFit="contain"
        fullscreenOptions={{ enable: true }}
        allowsPictureInPicture
      />
      {status === "error" ? (
        <View style={styles.videoError}>
          <Message tone="danger">{t("review.playbackError")}</Message>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1 },
  content: { padding: spacing.lg, gap: spacing.lg },
  video: {
    width: "100%",
    aspectRatio: 16 / 9,
    borderRadius: radius.sm,
    overflow: "hidden",
    backgroundColor: colors.card,
  },
  videoError: {
    ...StyleSheet.absoluteFill,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.lg,
  },
  details: { gap: spacing.xs },
  title: { color: colors.text, fontSize: 18, fontWeight: "700" },
  capitalized: { textTransform: "capitalize" },
  detail: { color: colors.textVariant, fontSize: 14 },
  scene: {
    color: colors.text,
    fontSize: 15,
    lineHeight: 21,
    marginTop: spacing.sm,
  },
});
