import { router } from "expo-router";
import { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { mutate } from "swr";
import { camerasFromConfig } from "../../src/cameras.ts";
import { LatestFrame } from "../../src/components/LatestFrame.tsx";
import {
  Button,
  Card,
  Message,
  SectionTitle,
} from "../../src/components/ui.tsx";
import { useConfig, useProfile } from "../../src/hooks/useServerData.ts";
import {
  type Connection,
  useServers,
} from "../../src/servers/ServersProvider.tsx";
import { colors, spacing } from "../../src/theme.ts";

// the grid shows many frames, so it refreshes them slowly
const GRID_REFRESH_MS = 10_000;

export default function CamerasScreen() {
  const { t } = useTranslation();
  const { ready, connections, signedOut } = useServers();
  const [refreshing, setRefreshing] = useState(false);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    await mutate(() => true);
    setRefreshing(false);
  }, []);

  if (!ready) {
    return <ActivityIndicator style={styles.loading} color={colors.text} />;
  }

  if (connections.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyTitle}>{t("cameras.empty.title")}</Text>
        <Message>{t("cameras.empty.description")}</Message>
        <Button
          title={t("cameras.empty.action")}
          onPress={() => router.push("/servers/add")}
        />
      </View>
    );
  }

  return (
    <ScrollView
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={refresh}
          tintColor={colors.text}
        />
      }
    >
      {connections.map((connection) =>
        signedOut.has(connection.server.id) ? (
          <SignedOutCard key={connection.server.id} connection={connection} />
        ) : (
          <ServerCameras
            key={connection.server.id}
            connection={connection}
            showName={connections.length > 1}
          />
        ),
      )}
    </ScrollView>
  );
}

function ServerCameras({
  connection,
  showName,
}: {
  connection: Connection;
  showName: boolean;
}) {
  const { t } = useTranslation();
  const { width } = useWindowDimensions();
  const config = useConfig(connection);
  const profile = useProfile(connection);
  // two columns once there's room for them
  const columns = width >= 700 ? 2 : 1;

  const name = connection.server.name;
  const header = showName ? <SectionTitle>{name}</SectionTitle> : null;

  if (config.error || profile.error) {
    return (
      <View style={styles.section}>
        {header}
        <Card>
          <Message tone="danger">
            {t("common.loadError", { server: name })}
          </Message>
          <Button
            title={t("common.retry")}
            variant="secondary"
            onPress={() => {
              void config.mutate();
              void profile.mutate();
            }}
          />
        </Card>
      </View>
    );
  }

  if (!config.data || !profile.data) {
    return (
      <View style={styles.section}>
        {header}
        <ActivityIndicator color={colors.text} />
      </View>
    );
  }

  const cameras = camerasFromConfig(config.data, profile.data.allowed_cameras);

  return (
    <View style={styles.section}>
      {header}
      {cameras.length === 0 ? (
        <Message>{t("cameras.noCameras", { server: name })}</Message>
      ) : null}
      <View style={styles.grid}>
        {cameras.map((camera) => (
          <Pressable
            key={camera.name}
            accessibilityRole="button"
            accessibilityLabel={camera.label}
            style={({ pressed }) => [
              styles.tile,
              { width: columns === 1 ? "100%" : "49%" },
              pressed && styles.pressed,
            ]}
            onPress={() =>
              router.push({
                pathname: "/camera/[serverId]/[camera]",
                params: { serverId: connection.server.id, camera: camera.name },
              })
            }
          >
            <LatestFrame
              connection={connection}
              camera={camera.name}
              aspectRatio={camera.aspectRatio}
              height={columns === 1 ? 360 : 270}
              refreshMs={GRID_REFRESH_MS}
            />
            <Text style={styles.tileLabel} numberOfLines={1}>
              {camera.label}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

function SignedOutCard({ connection }: { connection: Connection }) {
  const { t } = useTranslation();
  return (
    <Card>
      <Message>
        {t("cameras.signedOut", { server: connection.server.name })}
      </Message>
      <Button
        title={t("cameras.signInAgain")}
        variant="secondary"
        onPress={() =>
          router.push({
            pathname: "/servers/add",
            params: { serverId: connection.server.id },
          })
        }
      />
    </Card>
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1 },
  content: { padding: spacing.lg, gap: spacing.xl },
  empty: {
    flex: 1,
    justifyContent: "center",
    padding: spacing.xl,
    gap: spacing.lg,
  },
  emptyTitle: { color: colors.text, fontSize: 22, fontWeight: "700" },
  section: { gap: spacing.md },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: spacing.lg,
  },
  tile: { gap: spacing.xs },
  pressed: { opacity: 0.7 },
  tileLabel: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "600",
    paddingHorizontal: spacing.xs,
  },
});
