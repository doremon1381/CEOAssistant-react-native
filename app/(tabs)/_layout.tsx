import { Tabs } from "expo-router";
import { BookOpen, Box, Home, MessageCircle, User } from "lucide-react-native";
import React from "react";
import { View } from "react-native";

import TopBar from "../components/TopBar";

// Tab bar typography: 12px medium (matches TAB_LABEL in typography.ts)
const TAB_FONT_SIZE = 12;
const TAB_FONT_WEIGHT = "500" as const;

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        header: (props) => <TopBar {...props} />,
        tabBarStyle: {
          height: 70,
          paddingBottom: 10,
          paddingTop: 10,
          backgroundColor: "#ffffff",
          borderTopWidth: 0,
          elevation: 10,
          shadowColor: "#000",
          shadowOpacity: 0.05,
        },
        tabBarActiveTintColor: "#011f4b",
        tabBarInactiveTintColor: "#9ca3af",
        // Using typography scale: text-xs (12px) font-medium (500)
        tabBarLabelStyle: { fontSize: TAB_FONT_SIZE, fontWeight: TAB_FONT_WEIGHT, marginTop: 4 },
      }}
    >
      <Tabs.Screen
        name="qa"
        options={{
          title: "Hỏi & đáp",
          tabBarIcon: ({ color }) => <MessageCircle size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="learning"
        options={{
          title: "Học tập",
          tabBarIcon: ({ color }) => <BookOpen size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="index"
        options={{
          title: "Tổng quan",
          tabBarIcon: ({ focused }) => (
            <View className={`p-2 rounded-full ${focused ? "bg-muted" : ""}`}>
              <Home size={24} color={focused ? "#011f4b" : "#9ca3af"} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="products"
        options={{
          title: "Sản phẩm",
          tabBarIcon: ({ color }) => <Box size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Hồ sơ",
          tabBarIcon: ({ color }) => <User size={24} color={color} />,
        }}
      />
    </Tabs>
  );
}
