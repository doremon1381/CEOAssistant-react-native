import { MessageCircle } from "lucide-react-native";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { Expert } from "../../data/consultingMock";
import { CARD_TITLE, CARD_SUBTITLE, BADGE, MICRO, AVATAR_LG } from "../../styles/typography";

export default function ExpertCard({ expert }: { expert: Expert }) {
  return (
    <View className="w-[160px] bg-white p-4 rounded-xl shadow-sm border border-gray-100 mr-3 flex-col items-center">
      {/* Avatar & Online Status */}
      <View className="relative mb-3">
        <View className="w-14 h-14 rounded-full bg-yellow-400 items-center justify-center">
          <Text className={`${AVATAR_LG} text-white`}>
            {expert.initials}
          </Text>
        </View>
        {expert.isOnline && (
          <View className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white" />
        )}
      </View>

      {/* Info */}
      <Text
        className={`${CARD_TITLE} text-center mb-1 h-10`}
        numberOfLines={2}
      >
        {expert.name}
      </Text>
      <Text
        className={`${CARD_SUBTITLE} text-center mb-3 h-8`}
        numberOfLines={2}
      >
        {expert.specialty}
      </Text>

      {/* Online Badge Text */}
      <View
        className={`px-2 py-0.5 rounded-md mb-3 ${expert.isOnline ? "bg-green-50" : "bg-gray-100"}`}
      >
        <Text
          className={`${BADGE} ${expert.isOnline ? "text-green-600" : "text-text-muted"}`}
        >
          {expert.isOnline ? "Online" : "Offline"}
        </Text>
      </View>

      {/* Actions */}
      <View className="flex-row items-center w-full justify-between mt-auto">
        <TouchableOpacity>
          <Text className={`${MICRO} text-primary underline`}>
            Xem thông tin
          </Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <MessageCircle size={16} color="#011f4b" />
        </TouchableOpacity>
      </View>
    </View>
  );
}
