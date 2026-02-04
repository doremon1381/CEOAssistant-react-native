import { Bot } from "lucide-react-native";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { ChatThread } from "../../data/consultingMock";
import { CARD_TITLE, BODY, CAPTION, BADGE, MICRO, AVATAR_MD } from "../../styles/typography";

export default function ChatListItem({ chat }: { chat: ChatThread }) {
  return (
    <TouchableOpacity className="flex-row items-start p-4 bg-white border-b border-gray-100 active:bg-gray-50">
      {/* Avatar */}
      <View className="relative mr-3">
        <View
          className={`w-12 h-12 rounded-full items-center justify-center ${chat.isBot ? "bg-secondary" : "bg-yellow-400"}`}
        >
          {chat.isBot ? (
            <Bot size={24} color="white" />
          ) : (
            <Text className={`${AVATAR_MD} text-white`}>
              {chat.initials}
            </Text>
          )}
        </View>
        {chat.isOnline && (
          <View className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
        )}
      </View>

      {/* Content */}
      <View className="flex-1">
        <View className="flex-row justify-between mb-1">
          <Text
            className={`${CARD_TITLE} flex-1 mr-2`}
            numberOfLines={1}
          >
            {chat.sender}
          </Text>
          <Text className={CAPTION}>{chat.time}</Text>
        </View>

        <Text className={`${BODY} mb-2`} numberOfLines={2}>
          {chat.lastMessage}
        </Text>

        {/* Footer: Tags & Badge */}
        <View className="flex-row justify-between items-center">
          <View className="flex-row gap-1">
            {chat.tags.map((tag) => (
              <View
                key={tag}
                className="bg-gray-100 px-2 py-0.5 rounded"
              >
                <Text className={`${BADGE} text-text-secondary`}>
                  {tag}
                </Text>
              </View>
            ))}
          </View>

          {chat.unreadCount > 0 && (
            <View className="bg-primary w-5 h-5 rounded-full items-center justify-center">
              <Text className={`${MICRO} text-white`}>
                {chat.unreadCount}
              </Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}
