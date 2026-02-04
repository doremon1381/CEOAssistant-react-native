import { Box } from "lucide-react-native";
import React from "react";
import { Text, View } from "react-native";
import { H2, BODY } from "../styles/typography";

export default function ProductsScreen() {
  return (
    <View className="flex-1 bg-background items-center justify-center">
      <Box size={48} color="#011f4b" />
      <Text className={`${H2} mt-4`}>Sản phẩm</Text>
      <Text className={`${BODY} mt-2`}>Xem danh sách sản phẩm</Text>
    </View>
  );
}
