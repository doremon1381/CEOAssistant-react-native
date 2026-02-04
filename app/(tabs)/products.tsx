import { Box } from "lucide-react-native";
import React from "react";
import { Text, View } from "react-native";

export default function ProductsScreen() {
  return (
    <View className="flex-1 bg-background items-center justify-center">
      <Box size={48} color="#011f4b" />
      <Text className="text-foreground text-xl font-bold mt-4">Sản phẩm</Text>
      <Text className="text-gray-500 mt-2">Xem danh sách sản phẩm</Text>
    </View>
  );
}
