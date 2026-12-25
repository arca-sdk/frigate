import { reviewThumbnailUrl } from "@frigate/client";
import type { ReviewSegmentWithStatus } from "@frigate/contracts";
import { Image } from "expo-image";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { reviewLabels } from "../cameras.ts";
import { formatDateTime } from "../format.ts";
import { useMediaHeaders } from "../hooks/useMediaHeaders.ts";
import type { Connection } from "../servers/ServersProvider.tsx";
import { colors, radius, spacing } from "../theme.ts";

export function ReviewRow({
  connection,
  review,
  cameraLabel,
  showServer,
  onPress,
}: {
  connection: Connection;
  review: ReviewSegmentWithStatus;
  cameraLabel: string;
  /** Name the server too, when items from several are mixed. */
  showServer: boolean;
  onPress: () => void;
}) {
  const { t } = useTranslation();
  const { headers } = useMediaHeaders(connection);
  const labels = reviewLabels(review.data).join(", ");
  // a generated description's title is a sentence; labels read better capitalized
  const describedTitle =
    typeof review.data.metadata?.title === "string"
      ? review.data.metadata.title
      : null;
  const title = describedTitle ?? labels;
  const where = showServer
    ? `${cameraLabel} · ${connection.server.name}`
    : cameraLabel;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={[
        title,
        where,
        formatDateTime(review.start_time),
        review.has_been_reviewed
          ? t("review.reviewed")
          : t("review.unreviewed"),
      ].join(", ")}
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <View style={styles.thumbnail}>
        {headers ? (
          <Image
            style={StyleSheet.absoluteFill}
            source={{
              uri: reviewThumbnailUrl(connection.serverUrl, review),
              headers,
            }}
            contentFit="cover"
            cachePolicy="memory-disk"
            recyclingKey={review.id}
          />
        ) : null}
        <View
          style={[
            styles.severity,
            {
              backgroundColor:
                review.severity === "alert" ? colors.alert : colors.detection,
            },
          ]}
        />
      </View>
      <View style={styles.text}>
        <Text
          numberOfLines={1}
          style={[
            styles.title,
            describedTitle === null && styles.capitalized,
            review.has_been_reviewed && styles.dimmed,
          ]}
        >
          {title}
        </Text>
        <Text numberOfLines={1} style={styles.detail}>
          {where}
        </Text>
        <Text numberOfLines={1} style={styles.detail}>
          {review.end_time === null
            ? t("review.ongoing")
            : formatDateTime(review.start_time)}
        </Text>
      </View>
      {!review.has_been_reviewed ? <View style={styles.unreviewed} /> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingVertical: spacing.sm,
  },
  pressed: { opacity: 0.6 },
  thumbnail: {
    width: 112,
    aspectRatio: 16 / 9,
    borderRadius: radius.sm,
    overflow: "hidden",
    backgroundColor: colors.card,
  },
  severity: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
  },
  text: { flex: 1, gap: 2 },
  title: { color: colors.text, fontSize: 16, fontWeight: "600" },
  capitalized: { textTransform: "capitalize" },
  dimmed: { color: colors.textVariant },
  detail: { color: colors.textVariant, fontSize: 13 },
  unreviewed: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.selected,
  },
});
