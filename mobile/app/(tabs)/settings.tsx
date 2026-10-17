import { API_VERSION } from "@frigate/contracts";
import Constants from "expo-constants";
import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { Alert, ScrollView, StyleSheet, Text, View } from "react-native";
import { Button, Card, SectionTitle } from "../../src/components/ui.tsx";
import {
  type Connection,
  useServers,
} from "../../src/servers/ServersProvider.tsx";
import { colors, spacing } from "../../src/theme.ts";

export default function SettingsScreen() {
  const { t } = useTranslation();
  const { connections } = useServers();

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.section}>
        <SectionTitle>{t("settings.servers")}</SectionTitle>
        {connections.map((connection) => (
          <ServerCard key={connection.server.id} connection={connection} />
        ))}
        <Button
          title={t("settings.addServer")}
          variant="secondary"
          onPress={() => router.push("/servers/add")}
        />
      </View>

      <View style={styles.section}>
        <SectionTitle>{t("settings.about")}</SectionTitle>
        <Text style={styles.detail}>
          {t("settings.version", {
            version: Constants.expoConfig?.version ?? "?",
          })}
        </Text>
        <Text style={styles.detail}>
          {t("settings.apiVersion", { version: API_VERSION })}
        </Text>
      </View>
    </ScrollView>
  );
}

function ServerCard({ connection }: { connection: Connection }) {
  const { t } = useTranslation();
  const { signedOut, removeServer } = useServers();
  const { server, auth } = connection;
  const session = auth?.session ?? null;
  const isSignedOut = signedOut.has(server.id);

  const status =
    auth === null
      ? t("settings.noSignIn")
      : isSignedOut || session === null
        ? t("settings.signedOut")
        : t("settings.signedInAs", { user: session.user, role: session.role });

  const confirmRemove = () =>
    Alert.alert(
      t("settings.removeConfirm.title", { server: server.name }),
      t("settings.removeConfirm.message"),
      [
        { text: t("common.cancel"), style: "cancel" },
        {
          text: t("settings.removeConfirm.action"),
          style: "destructive",
          onPress: () => void removeServer(server.id),
        },
      ],
    );

  return (
    <Card>
      <View style={styles.serverText}>
        <Text style={styles.serverName}>{server.name}</Text>
        <Text style={styles.detail} numberOfLines={1}>
          {server.url}
        </Text>
        <Text style={[styles.detail, isSignedOut && styles.warning]}>
          {status}
        </Text>
      </View>
      <View style={styles.actions}>
        {isSignedOut ? (
          <Button
            title={t("settings.signInAgain")}
            variant="secondary"
            style={styles.action}
            onPress={() =>
              router.push({
                pathname: "/servers/add",
                params: { serverId: server.id },
              })
            }
          />
        ) : null}
        <Button
          title={t("settings.remove")}
          variant="danger"
          style={styles.action}
          onPress={confirmRemove}
        />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.lg, gap: spacing.xl },
  section: { gap: spacing.md },
  serverText: { gap: 2 },
  serverName: { color: colors.text, fontSize: 17, fontWeight: "600" },
  detail: { color: colors.textVariant, fontSize: 14 },
  warning: { color: colors.danger },
  actions: { flexDirection: "row", gap: spacing.sm },
  action: { flex: 1 },
});
