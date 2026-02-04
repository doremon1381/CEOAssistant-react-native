import { DrawerActions, useNavigation } from "@react-navigation/native";
import { Bell, Menu } from "lucide-react-native";
import React, { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { useNotification } from "../context/NotificationContext";
import { useUser } from "../context/UserContext";
import { H2, MICRO, AVATAR_SM } from "../styles/typography";
import NotificationDropdown from "./NotificationDropdown";
import ProfileDropdown from "./ProfileDropdown";

export default function TopBar() {
  const navigation = useNavigation();
  const { unreadCount } = useNotification();
  const { user } = useUser();

  // State to manage which dropdown is open (if any)
  const [activeDropdown, setActiveDropdown] = useState<
    "none" | "notification" | "profile"
  >("none");

  const toggleNotification = () => {
    setActiveDropdown(
      activeDropdown === "notification" ? "none" : "notification",
    );
  };

  const toggleProfile = () => {
    setActiveDropdown(activeDropdown === "profile" ? "none" : "profile");
  };

  const closeDropdowns = () => setActiveDropdown("none");

  const handleOpenDrawer = () => {
    // Dispatches the Open Drawer action which bubbles up to the Root Drawer
    navigation.dispatch(DrawerActions.openDrawer());
  };

  return (
    <>
      <View className="flex-row items-center justify-between px-5 pt-12 pb-4 bg-white shadow-sm z-50 border-b border-gray-100">
        {/* LEFT: Hamburger Menu + Page Title */}
        <View className="flex-row items-center gap-4">
          <TouchableOpacity onPress={handleOpenDrawer} className="p-1">
            <Menu color="#1f2937" size={28} />
          </TouchableOpacity>
          <Text className={H2}>Tổng quan</Text>
        </View>

        {/* RIGHT: Action Icons */}
        <View className="flex-row items-center gap-4">
          {/* Notification Button */}
          <TouchableOpacity
            onPress={toggleNotification}
            className="relative p-1"
          >
            <Bell color="#374151" size={24} />
            {unreadCount > 0 && (
              <View className="absolute top-0 right-0 bg-destructive w-4 h-4 rounded-full items-center justify-center border border-white">
                <Text className={`${MICRO} text-white`}>
                  {unreadCount > 9 ? "9+" : unreadCount}
                </Text>
              </View>
            )}
          </TouchableOpacity>

          {/* User Profile Button */}
          <TouchableOpacity onPress={toggleProfile}>
            <View className="w-9 h-9 rounded-full bg-primary items-center justify-center shadow-sm border border-gray-200">
              <Text className={`${AVATAR_SM} text-white`}>
                {user?.avatarInitials || "US"}
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {/* Dropdown Overlays */}
      <NotificationDropdown
        visible={activeDropdown === "notification"}
        onClose={closeDropdowns}
      />

      <ProfileDropdown
        visible={activeDropdown === "profile"}
        onClose={closeDropdowns}
      />
    </>
  );
}
