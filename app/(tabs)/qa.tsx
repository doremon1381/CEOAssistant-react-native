import { MessageCircle, Users } from "lucide-react-native";
import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import ChatListItem from "../components/consulting/ChatListItem";
import ExpertCard from "../components/consulting/ExpertCard";
import FilterBar from "../components/consulting/FilterBar";
import {
  ConsultingProvider,
  useConsulting,
} from "../context/consultingContext";
import { CATEGORIES, TAGS } from "../data/consultingMock";
import { H2, H3, H4, BODY, BTN_SM } from "../styles/typography";

function QuestionsView() {
  const {
    filteredExperts,
    filteredChats,
    selectedCategory,
    setSelectedCategory,
    selectedTag,
    setSelectedTag,
  } = useConsulting();

  return (
    <ScrollView
      className="flex-1 bg-gray-50"
      showsVerticalScrollIndicator={false}
    >
      {/* SECTION A: Financial Consulting */}
      <View className="bg-white pt-5 pb-2 mb-2">
        <View className="px-4 mb-4">
          <View className="flex-row items-center gap-2 mb-1">
            <MessageCircle size={20} color="#1f2937" />
            <Text className={H2}>
              Tư vấn tài chính
            </Text>
          </View>
          <Text className={BODY}>
            Nhận tư vấn từ AI và chuyên gia tài chính
          </Text>
        </View>

        {/* Experts Header & Filter */}
        <View className="px-4 flex-row justify-between items-center mb-3">
          <View className="flex-row items-center gap-2">
            <Users size={18} color="#374151" />
            <Text className={H4}>
              Chuyên gia đang hoạt động
            </Text>
          </View>
          <TouchableOpacity className="bg-gray-100 px-3 py-1 rounded-full">
            <Text className={`${BTN_SM} text-text-secondary`}>Tất cả</Text>
          </TouchableOpacity>
        </View>

        <FilterBar
          items={CATEGORIES}
          selectedItem={selectedCategory}
          onSelect={setSelectedCategory}
        />

        {/* Expert Cards Horizontal Scroll */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 20 }}
        >
          {filteredExperts.map((expert) => (
            <ExpertCard key={expert.id} expert={expert} />
          ))}
        </ScrollView>
      </View>

      {/* SECTION B: Recent Messages */}
      <View className="bg-white flex-1 min-h-[500px]">
        <View className="p-4 border-b border-gray-100">
          <View className="flex-row items-center gap-2 mb-3">
            <MessageCircle size={20} color="#1f2937" />
            <Text className={H3}>
              Tin nhắn gần đây
            </Text>
          </View>

          <FilterBar
            items={TAGS}
            selectedItem={selectedTag}
            onSelect={setSelectedTag}
          />
        </View>

        {/* Chat List */}
        <View>
          {filteredChats.map((chat) => (
            <ChatListItem key={chat.id} chat={chat} />
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

// Wrap with Provider for Logic
export default function QAScreen() {
  return (
    <ConsultingProvider>
      <QuestionsView />
    </ConsultingProvider>
  );
}
