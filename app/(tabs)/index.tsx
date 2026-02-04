import {
  ChevronRight,
  CreditCard,
  DollarSign,
  PieChart,
  TrendingUp,
} from "lucide-react-native";
import React from "react";
import {
  ImageBackground,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { BADGE, BTN, H1, H3, BODY } from "../styles/typography";

export default function DashboardScreen() {
  return (
    <ScrollView
      className="flex-1 bg-background px-4 py-2"
      showsVerticalScrollIndicator={false}
    >
      {/* 1. Promotion Card */}
      <View className="h-44 w-full rounded-2xl overflow-hidden mb-5 relative bg-gray-300">
        <ImageBackground
          source={{
            uri: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1000&auto=format&fit=crop",
          }}
          className="flex-1 justify-center px-5 bg-cover"
        >
          <View className="absolute inset-0 bg-black/30" />
          <View className="bg-white px-3 py-1 rounded-full self-start mb-2">
            <Text className={`${BADGE} text-primary uppercase`}>
              • KHUYẾN MÃI
            </Text>
          </View>
          <Text className={`${H1} text-white mb-1`}>
            Giảm 30% gói Enterprise
          </Text>
          <Text className={`${BODY} text-white mb-4`}>
            Ưu đãi đặc biệt cho doanh nghiệp.
          </Text>
          <TouchableOpacity className="bg-white px-4 py-2 rounded-lg self-start">
            <Text className={`${BTN} text-primary`}>Xem thêm</Text>
          </TouchableOpacity>
        </ImageBackground>
      </View>

      {/* 2. Orange Expense Card */}
      <View className="bg-[#f97316] w-full rounded-2xl p-5 mb-5 shadow-sm">
        <View className="flex-row items-center gap-2 mb-2">
          <View className="bg-white/20 p-2 rounded-lg">
            <DollarSign color="white" size={20} />
          </View>
          <View className="bg-white/20 px-3 py-1 rounded-full">
            <Text className={`${BADGE} text-white`}>Chi phí</Text>
          </View>
        </View>

        <Text className={`${H3} text-white mb-1`}>
          Chi phí tháng này
        </Text>
        <Text className={`${BODY} text-white/90`}>
          Tổng chi: <Text className="font-bold underline">370tr</Text> | Nhân
          sự: {"\n"}
          <Text className="font-bold underline">180tr</Text> | Hoạt động:{" "}
          <Text className="font-bold underline">120tr</Text> |...
        </Text>

        {/* Pagination Dots */}
        <View className="flex-row mt-4 gap-1">
          <View className="w-1.5 h-1.5 rounded-full bg-white/50" />
          <View className="w-1.5 h-1.5 rounded-full bg-white/50" />
          <View className="w-4 h-1.5 rounded-full bg-white" />
          <View className="w-1.5 h-1.5 rounded-full bg-white/50" />
        </View>
      </View>

      {/* 3. Quick Action Grid */}
      <View className="flex-row justify-between mb-5">
        <ActionIcon icon={PieChart} color="#10b981" bg="#d1fae5" />
        <ActionIcon icon={DollarSign} color="#10b981" bg="#d1fae5" />
        <ActionIcon icon={TrendingUp} color="#f59e0b" bg="#fef3c7" />
        <ActionIcon icon={CreditCard} color="#ef4444" bg="#fee2e2" />
      </View>

      {/* 4. Financial Index Card */}
      <TouchableOpacity className="bg-primary rounded-2xl p-5 mb-10 flex-row items-center shadow-md">
        <View className="bg-white/10 w-12 h-16 rounded-lg mr-4 items-center justify-end pb-2">
          <View className="flex-row gap-1 items-end">
            <View className="w-1 h-3 bg-white rounded-t-sm" />
            <View className="w-1 h-6 bg-white rounded-t-sm" />
            <View className="w-1 h-4 bg-white rounded-t-sm" />
          </View>
        </View>

        <View className="flex-1">
          <Text className={`${H3} text-white mb-1`}>
            Nhóm Chỉ Số Tài Chính
          </Text>
          <Text className={`${BODY} text-white/70`}>
            Xem phân tích chi tiết các chỉ số: Sinh lời, Thanh khoản, Đòn bẩy...
          </Text>
        </View>

        <ChevronRight color="white" size={24} />
      </TouchableOpacity>
    </ScrollView>
  );
}

// Helper component for Grid Icons
const ActionIcon = ({
  icon: Icon,
  color,
  bg,
}: {
  icon: React.ComponentType<{ size: number; color: string }>;
  color: string;
  bg: string;
}) => (
  <TouchableOpacity className="w-[80px] h-[80px] rounded-2xl items-center justify-center shadow-sm bg-white">
    <View style={{ backgroundColor: bg }} className="p-2 rounded-full mb-1">
      <Icon size={24} color={color} />
    </View>
  </TouchableOpacity>
);
