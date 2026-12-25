import {
  checkCompatibility,
  fetchServerInfo,
  InvalidServerUrlError,
  normalizeServerUrl,
  NotFrigateError,
  ServerUnreachableError,
  SignInError,
} from "@frigate/client";
import * as Device from "expo-device";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
} from "react-native";
import { Button, Message, TextField } from "../../src/components/ui.tsx";
import {
  defaultServerName,
  newServerId,
  type SavedServer,
} from "../../src/servers/registry.ts";
import { useServers } from "../../src/servers/ServersProvider.tsx";
import { spacing } from "../../src/theme.ts";

type Step =
  | { kind: "address" }
  /** The server is checked and needs a sign-in before it's saved. */
  | { kind: "signIn"; server: SavedServer };

type ErrorKey =
  | "invalidAddress"
  | "unreachable"
  | "notFrigate"
  | "updateServer"
  | "updateApp"
  | "credentials"
  | "rateLimited"
  | "authDisabled"
  | "save"
  | "server";

function deviceName(): string {
  return Device.deviceName ?? Device.modelName ?? "Frigate app";
}

/**
 * Adds a server: check its address and API version, then sign in. Opened with
 * a serverId, it signs in again to a server that was signed out.
 */
export default function AddServerScreen() {
  const { t } = useTranslation();
  const { serverId } = useLocalSearchParams<{ serverId?: string }>();
  const { connections, authFor, saveServer } = useServers();
  const existing = connections.find((c) => c.server.id === serverId);

  const [step, setStep] = useState<Step>(
    existing
      ? { kind: "signIn", server: existing.server }
      : { kind: "address" },
  );
  const [address, setAddress] = useState("");
  const [name, setName] = useState("");
  const [user, setUser] = useState(existing?.auth?.session?.user ?? "");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<ErrorKey | null>(null);

  const finish = async (server: SavedServer) => {
    try {
      await saveServer(server);
    } catch {
      setError("save");
      return;
    }
    router.dismissTo("/");
  };

  const checkAddress = async () => {
    if (busy || !address.trim()) {
      return;
    }
    setError(null);
    let url: URL;
    try {
      url = normalizeServerUrl(address);
    } catch (e) {
      if (e instanceof InvalidServerUrlError) {
        setError("invalidAddress");
        return;
      }
      throw e;
    }

    setBusy(true);
    try {
      const info = await fetchServerInfo(url);
      const compatibility = checkCompatibility(info);
      if (!compatibility.compatible) {
        setError(
          compatibility.update === "server" ? "updateServer" : "updateApp",
        );
        return;
      }
      const server: SavedServer = {
        id: newServerId(),
        name: name.trim() || defaultServerName(url),
        url: url.toString(),
        authEnabled: info!.auth_enabled,
      };
      if (server.authEnabled) {
        setStep({ kind: "signIn", server });
      } else {
        await finish(server);
      }
    } catch (e) {
      if (e instanceof ServerUnreachableError) {
        setError("unreachable");
      } else if (e instanceof NotFrigateError) {
        setError("notFrigate");
      } else {
        setError("server");
      }
    } finally {
      setBusy(false);
    }
  };

  const signIn = async (server: SavedServer) => {
    if (busy || !user.trim() || !password) {
      return;
    }
    setError(null);
    setBusy(true);
    try {
      await authFor(server.id, new URL(server.url)).signIn(
        user.trim(),
        password,
        deviceName(),
      );
      await finish(server);
    } catch (e) {
      if (e instanceof SignInError) {
        const reasons: Record<SignInError["reason"], ErrorKey> = {
          credentials: "credentials",
          rate_limited: "rateLimited",
          auth_disabled: "authDisabled",
          server: "server",
        };
        setError(reasons[e.reason]);
      } else {
        setError("unreachable");
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        {step.kind === "address" ? (
          <>
            <TextField
              label={t("addServer.addressLabel")}
              hint={t("addServer.addressHint")}
              value={address}
              onChangeText={setAddress}
              placeholder="https://"
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType="url"
              textContentType="URL"
              returnKeyType="next"
            />
            <TextField
              label={t("addServer.nameLabel")}
              value={name}
              onChangeText={setName}
              placeholder={t("addServer.namePlaceholder")}
              returnKeyType="go"
              onSubmitEditing={() => void checkAddress()}
            />
            {address.trim().startsWith("http://") ? (
              <Message>{t("addServer.insecure")}</Message>
            ) : null}
            {error ? (
              <Message tone="danger">{t(`addServer.errors.${error}`)}</Message>
            ) : null}
            <Button
              title={busy ? t("addServer.checking") : t("addServer.continue")}
              busy={busy}
              disabled={address.trim() === ""}
              onPress={() => void checkAddress()}
            />
          </>
        ) : (
          <>
            <Stack.Screen options={{ title: t("addServer.signInTitle") }} />
            <Message>
              {t("addServer.signInTo", { server: step.server.name })}
            </Message>
            <TextField
              label={t("addServer.userLabel")}
              value={user}
              onChangeText={setUser}
              autoCapitalize="none"
              autoCorrect={false}
              textContentType="username"
              autoComplete="username"
              returnKeyType="next"
            />
            <TextField
              label={t("addServer.passwordLabel")}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              textContentType="password"
              autoComplete="current-password"
              returnKeyType="go"
              onSubmitEditing={() => void signIn(step.server)}
            />
            {error ? (
              <Message tone="danger">{t(`addServer.errors.${error}`)}</Message>
            ) : null}
            <Button
              title={busy ? t("addServer.signingIn") : t("addServer.signIn")}
              busy={busy}
              disabled={user.trim() === "" || password === ""}
              onPress={() => void signIn(step.server)}
            />
          </>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: spacing.lg, gap: spacing.lg },
});
