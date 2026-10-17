import "../src/i18n.ts";
import { DarkTheme, Stack, ThemeProvider } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useTranslation } from "react-i18next";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { ServersProvider } from "../src/servers/ServersProvider.tsx";
import { colors } from "../src/theme.ts";

const theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.background,
    card: colors.background,
    text: colors.text,
    border: colors.secondary,
    primary: colors.selected,
  },
};

export default function RootLayout() {
  const { t } = useTranslation();

  return (
    <SafeAreaProvider>
      <ThemeProvider value={theme}>
        <ServersProvider>
          <StatusBar style="light" />
          <Stack
            screenOptions={{
              headerStyle: { backgroundColor: colors.background },
              headerTintColor: colors.text,
              contentStyle: { backgroundColor: colors.background },
            }}
          >
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen
              name="servers/add"
              options={{ title: t("addServer.title"), presentation: "modal" }}
            />
            <Stack.Screen
              name="camera/[serverId]/[camera]"
              options={{ title: "" }}
            />
            <Stack.Screen
              name="review/[serverId]/[reviewId]"
              options={{ title: "" }}
            />
          </Stack>
        </ServersProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
