import { BookOpen } from "lucide-react-native";
import React from "react";
import { Text, View } from "react-native";
import { H2, BODY } from "../styles/typography";

export default function LearningScreen() {
  return (
    <View className="flex-1 bg-background items-center justify-center">
      <BookOpen size={48} color="#011f4b" />
      <Text className={`${H2} mt-4`}>Học tập</Text>
      <Text className={`${BODY} mt-2`}>Khám phá các khóa học</Text>
    </View>
  );
}
