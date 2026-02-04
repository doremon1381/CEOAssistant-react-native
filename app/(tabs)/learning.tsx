import { BookOpen } from "lucide-react-native";
import React from "react";
import { Text, View } from "react-native";

export default function LearningScreen() {
  return (
    <View className="flex-1 bg-background items-center justify-center">
      <BookOpen size={48} color="#011f4b" />
      <Text className="text-foreground text-xl font-bold mt-4">Học tập</Text>
      <Text className="text-gray-500 mt-2">Khám phá các khóa học</Text>
    </View>
  );
}
