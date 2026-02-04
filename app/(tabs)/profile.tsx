import { User } from "lucide-react-native";
import React from "react";
import { Text, View } from "react-native";

export default function ProfileScreen() {
  return (
    <View className="flex-1 bg-background items-center justify-center">
      <User size={48} color="#011f4b" />
      <Text className="text-foreground text-xl font-bold mt-4">Hồ sơ</Text>
      <Text className="text-gray-500 mt-2">Quản lý thông tin cá nhân</Text>
    </View>
  );
}
