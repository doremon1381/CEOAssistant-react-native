import { User } from "lucide-react-native";
import React from "react";
import { Text, View } from "react-native";
import { H2, BODY } from "../styles/typography";

export default function ProfileScreen() {
  return (
    <View className="flex-1 bg-background items-center justify-center">
      <User size={48} color="#011f4b" />
      <Text className={`${H2} mt-4`}>Hồ sơ</Text>
      <Text className={`${BODY} mt-2`}>Quản lý thông tin cá nhân</Text>
    </View>
  );
}
