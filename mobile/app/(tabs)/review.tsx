import type { ReviewSeverity } from "@frigate/contracts";
import { router } from "expo-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { cameraLabel } from "../../src/cameras.ts";
import { ReviewRow } from "../../src/components/ReviewRow.tsx";
import { Message } from "../../src/components/ui.tsx";
import {
  useAllReviews,
  useCameraLabels,
} from "../../src/hooks/useServerData.ts";
import { useActiveConnections } from "../../src/servers/ServersProvider.tsx";
import { colors, radius, spacing } from "../../src/theme.ts";

const REFRESH_MS = 30_000;

export default function ReviewScreen() {
  const { t } = useTranslation();
  const connections = useActiveConnections();
  const [severity, setSeverity] = useState<ReviewSeverity>("alert");
  // only a pull shows the spinner, not the background refreshes
  const [refreshing, setRefreshing] = useState(false);
  const reviews = useAllReviews(
    connections,
    { severity },
    { refreshInterval: REFRESH_MS },
  );
  const labels = useCameraLabels(connections);

  return (
    <View style={styles.screen}>
      <View accessibilityRole="tablist" style={styles.segments}>
        {(["alert", "detection"] as const).map((option) => (
          <Pressable
            key={option}
            accessibilityRole="tab"
            accessibilityState={{ selected: severity === option }}
            onPress={() => setSeverity(option)}
            style={[
              styles.segment,
              severity === option && styles.segmentSelected,
            ]}
          >
            <Text
              style={[
                styles.segmentText,
                severity === option && styles.segmentTextSelected,
              ]}
            >
              {option === "alert" ? t("review.alerts") : t("review.detections")}
            </Text>
          </Pressable>
        ))}
      </View>

      {reviews.data === undefined ? (
        <ActivityIndicator style={styles.loading} color={colors.text} />
      ) : (
        <FlatList
          data={reviews.data.items}
          keyExtractor={({ connection, review }) =>
            `${connection.server.id}/${review.id}`
          }
          contentContainerStyle={styles.list}
          refreshing={refreshing}
          onRefresh={async () => {
            setRefreshing(true);
            await reviews.mutate();
            setRefreshing(false);
          }}
          ListHeaderComponent={
            reviews.data.failed.length > 0 ? (
              <View style={styles.failed}>
                {reviews.data.failed.map((connection) => (
                  <Message key={connection.server.id} tone="danger">
                    {t("common.loadError", { server: connection.server.name })}
                  </Message>
                ))}
              </View>
            ) : undefined
          }
          ListEmptyComponent={<Message>{t("review.empty")}</Message>}
          renderItem={({ item: { connection, review } }) => (
            <ReviewRow
              connection={connection}
              review={review}
              cameraLabel={
                labels.data?.[connection.server.id]?.[review.camera] ??
                cameraLabel(review.camera)
              }
              showServer={connections.length > 1}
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
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  loading: { flex: 1 },
  segments: {
    flexDirection: "row",
    margin: spacing.lg,
    marginBottom: spacing.sm,
    padding: 2,
    borderRadius: radius.md,
    backgroundColor: colors.secondary,
  },
  segment: {
    flex: 1,
    minHeight: 36,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.md - 2,
  },
  segmentSelected: { backgroundColor: colors.card },
  segmentText: { color: colors.textVariant, fontSize: 15, fontWeight: "600" },
  segmentTextSelected: { color: colors.text },
  list: { paddingHorizontal: spacing.lg, paddingBottom: spacing.xl },
  failed: { gap: spacing.xs, paddingVertical: spacing.sm },
});
