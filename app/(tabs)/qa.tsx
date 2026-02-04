import { MessageCircle } from "lucide-react-native";
import React from "react";
import { Text, View } from "react-native";

export default function QAScreen() {
  return (
    <View className="flex-1 bg-background items-center justify-center">
      <MessageCircle size={48} color="#011f4b" />
      <Text className="text-foreground text-xl font-bold mt-4">Hỏi & đáp</Text>
      <Text className="text-gray-500 mt-2">Đặt câu hỏi và nhận câu trả lời</Text>
    </View>
  );
}
