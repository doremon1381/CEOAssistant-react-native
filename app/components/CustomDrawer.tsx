import { DrawerContentComponentProps } from "@react-navigation/drawer";
import { DrawerActions } from "@react-navigation/native";
import { usePathname, useRouter } from "expo-router";
import {
  BookOpen,
  Box,
  Home,
  Info,
  MessageCircle,
  User,
} from "lucide-react-native";
import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { H1, BODY, NAV_ITEM } from "../styles/typography";

const MENU_ITEMS = [
  { label: "Tổng quan", icon: Home, route: "/(tabs)" },
  { label: "Hỏi & đáp", icon: MessageCircle, route: "/(tabs)/qa" },
  { label: "Học tập", icon: BookOpen, route: "/(tabs)/learning" },
  { label: "Sản phẩm", icon: Box, route: "/(tabs)/products" },
  { label: "Hồ sơ", icon: User, route: "/(tabs)/profile" },
] as const;

export default function CustomDrawerContent(
  props: DrawerContentComponentProps,
) {
  const router = useRouter();
  const pathname = usePathname();

  const isActive = (route: string) => {
    if (route === "/(tabs)") {
      return pathname === "/" || pathname === "/(tabs)" || pathname === "/index";
    }
    return pathname === route || pathname === route.replace("/(tabs)", "");
  };

  const handleNavigation = (route: string) => {
    props.navigation.dispatch(DrawerActions.closeDrawer());
    router.push(route as any);
  };

  return (
    <View className="flex-1 bg-sidebar pt-16 px-4">
      {/* Header */}
      <View className="mb-8 pl-2 border-l-4 border-primary">
        <Text className={`${H1} text-primary`}>CEO Assistant</Text>
        <Text className={BODY}>
          Hỗ trợ cho các CEO
        </Text>
      </View>

      {/* Menu Items */}
      <ScrollView className="flex-1">
        {MENU_ITEMS.map((item, index) => {
          const active = isActive(item.route);
          return (
            <TouchableOpacity
              key={index}
              onPress={() => handleNavigation(item.route)}
              className={`flex-row items-center p-4 mb-2 rounded-lg ${
                active ? "bg-primary" : "bg-transparent"
              }`}
            >
              <item.icon size={22} color={active ? "#ffffff" : "#4b5563"} />
              <Text
                className={`ml-3 ${NAV_ITEM} ${
                  active ? "text-white" : "text-foreground"
                }`}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}

        <View className="h-[1px] bg-border my-2" />

        <TouchableOpacity className="flex-row items-center p-4 rounded-lg">
          <Info size={22} color="#4b5563" />
          <Text className={`ml-3 ${NAV_ITEM} text-foreground`}>Về chúng tôi</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
