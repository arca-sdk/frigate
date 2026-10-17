import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Tabs } from "expo-router/js-tabs";
import { useTranslation } from "react-i18next";
import type { ColorValue } from "react-native";
import { colors } from "../../src/theme.ts";

type IconName = keyof typeof MaterialCommunityIcons.glyphMap;

function tabIcon(name: IconName) {
  return ({ color, size }: { color: ColorValue; size: number }) => (
    // the tab bar passes the plain tint colors set below
    <MaterialCommunityIcons
      name={name}
      color={typeof color === "string" ? color : colors.text}
      size={size}
    />
  );
}

export default function TabsLayout() {
  const { t } = useTranslation();

  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.text,
        tabBarStyle: {
          backgroundColor: colors.background,
          borderTopColor: colors.secondary,
        },
        tabBarActiveTintColor: colors.text,
        tabBarInactiveTintColor: colors.muted,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: t("tabs.cameras"), tabBarIcon: tabIcon("cctv") }}
      />
      <Tabs.Screen
        name="review"
        options={{
          title: t("tabs.alerts"),
          tabBarIcon: tabIcon("bell-outline"),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: t("tabs.settings"),
          tabBarIcon: tabIcon("cog-outline"),
        }}
      />
    </Tabs>
  );
}
