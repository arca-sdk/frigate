import { router, Stack, useLocalSearchParams } from "expo-router";
import { useTranslation } from "react-i18next";
import { ActivityIndicator, ScrollView, StyleSheet, View } from "react-native";
import { cameraLabel, camerasFromConfig } from "../../../src/cameras.ts";
import { LatestFrame } from "../../../src/components/LatestFrame.tsx";
import { ReviewRow } from "../../../src/components/ReviewRow.tsx";
import { Button, Message, SectionTitle } from "../../../src/components/ui.tsx";
import { useConfig, useReviews } from "../../../src/hooks/useServerData.ts";
import {
  type Connection,
  useServers,
} from "../../../src/servers/ServersProvider.tsx";
import { colors, spacing } from "../../../src/theme.ts";

// close to live without a video stream; a frame a second
const FRAME_REFRESH_MS = 1_000;

export default function CameraScreen() {
  const { serverId, camera } = useLocalSearchParams<{
    serverId: string;
    camera: string;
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
    <CameraView
      key={`${serverId}/${camera}`}
      connection={connection}
      camera={camera}
    />
  );
}

function CameraView({
  connection,
  camera,
}: {
  connection: Connection;
  camera: string;
}) {
  const { t } = useTranslation();
  const config = useConfig(connection);
  const reviews = useReviews(
    connection,
    { camera },
    { refreshInterval: 30_000 },
  );
  const summary = config.data
    ? camerasFromConfig(config.data, null).find((c) => c.name === camera)
    : undefined;
  const label =
    summary?.label ??
    cameraLabel(camera, config.data?.cameras[camera]?.friendly_name);

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: label }} />
      <LatestFrame
        connection={connection}
        camera={camera}
        aspectRatio={summary?.aspectRatio ?? 16 / 9}
        height={720}
        refreshMs={FRAME_REFRESH_MS}
      />
      <View style={styles.section}>
        <SectionTitle>{t("cameras.recentActivity")}</SectionTitle>
        {reviews.error && !reviews.data ? (
          <>
            <Message tone="danger">
              {t("common.loadError", { server: connection.server.name })}
            </Message>
            <Button
              title={t("common.retry")}
              onPress={() => void reviews.mutate()}
            />
          </>
        ) : reviews.data === undefined ? (
          <ActivityIndicator color={colors.text} />
        ) : reviews.data.length === 0 ? (
          <Message>{t("cameras.noActivity")}</Message>
        ) : (
          reviews.data.map((review) => (
            <ReviewRow
              key={review.id}
              connection={connection}
              review={review}
              cameraLabel={label}
              showServer={false}
              onPress={() =>
                router.push({
                  pathname: "/review/[serverId]/[reviewId]",
                  params: {
                    serverId: connection.server.id,
                    reviewId: review.id,
                  },
                })
              }
            />
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1 },
  content: { padding: spacing.lg, gap: spacing.xl },
  section: { gap: spacing.sm },
});
