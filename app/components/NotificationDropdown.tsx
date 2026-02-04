import React from "react";
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  ScrollView,
  TouchableWithoutFeedback,
} from "react-native";
import { useNotification } from "../context/NotificationContext";
import { FileText, Bell, AlertCircle } from "lucide-react-native";
import { H3, BTN_SM, NOTIFICATION_TITLE, NOTIFICATION_BODY, MICRO, BTN } from "../styles/typography";

interface Props {
  visible: boolean;
  onClose: () => void;
}

export default function NotificationDropdown({ visible, onClose }: Props) {
  const { notifications, markAsRead, markAllAsRead } = useNotification();

  // Helper to render icon based on type
  const renderIcon = (type: string) => {
    switch (type) {
      case "report":
        return (
          <View className="bg-blue-100 p-2 rounded-full">
            <FileText size={18} color="#3b82f6" />
          </View>
        );
      case "system":
        return (
          <View className="bg-green-100 p-2 rounded-full">
            <Bell size={18} color="#22c55e" />
          </View>
        );
      case "payment":
        return (
          <View className="bg-orange-100 p-2 rounded-full">
            <AlertCircle size={18} color="#f97316" />
          </View>
        );
      default:
        return <Bell size={18} />;
    }
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <TouchableWithoutFeedback onPress={onClose}>
        <View className="flex-1 relative">
          {/* The Popover Card */}
          <View
            className="absolute top-[60px] right-4 w-[340px] bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden"
            style={{ elevation: 5 }} // Android shadow
          >
            {/* Header */}
            <View className="flex-row justify-between items-center p-4 border-b border-gray-100 bg-white">
              <Text className={H3}>Thông báo</Text>
              <TouchableOpacity onPress={markAllAsRead}>
                <Text className={`${BTN_SM} text-secondary`}>
                  Đánh dấu đã đọc
                </Text>
              </TouchableOpacity>
            </View>

            {/* List */}
            <ScrollView
              className="max-h-[400px]"
              showsVerticalScrollIndicator={false}
            >
              {notifications.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  onPress={() => markAsRead(item.id)}
                  className={`flex-row p-4 border-b border-gray-50 ${item.isRead ? "bg-white" : "bg-blue-50/30"}`}
                >
                  <View className="mr-3 mt-1">{renderIcon(item.type)}</View>
                  <View className="flex-1">
                    <View className="flex-row justify-between items-start">
                      <Text
                        className={`${NOTIFICATION_TITLE} mb-1 ${item.isRead ? "font-medium" : "font-bold"}`}
                      >
                        {item.title}
                      </Text>
                      {!item.isRead && (
                        <View className="w-2 h-2 rounded-full bg-secondary mt-1.5" />
                      )}
                    </View>
                    <Text className={`${NOTIFICATION_BODY} mb-2`}>
                      {item.message}
                    </Text>
                    <Text className={`${MICRO} text-text-muted`}>
                      {item.time}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Footer */}
            <TouchableOpacity className="p-3 bg-gray-50 items-center border-t border-gray-100">
              <Text className={`${BTN} text-secondary`}>
                Xem tất cả thông báo
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}
