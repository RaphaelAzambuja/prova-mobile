import { Tabs } from "expo-router";
import React from "react";

import { HapticTab } from "@/components/haptic-tab";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

import { Ionicons } from "@expo/vector-icons";

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
        tabBarInactiveTintColor: Colors[colorScheme ?? "dark"].tabIconDefault,
        headerShown: true,
        tabBarButton: HapticTab,
      }}
    >
      <Tabs.Screen
        name="gerenciamento"
        options={{
          title: "Gerenciamento",
          headerTitle: "Gerenciamento",
          tabBarIcon: ({ color }) => (
            <Ionicons name="create-outline" size={28} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="empresa"
        options={{
          title: "Empresa",
          headerTitle: "Sobre a Empresa",
          tabBarIcon: ({ color }) => (
            <Ionicons name="business-outline" size={28} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
