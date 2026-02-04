import { LogOut, Settings, User } from "lucide-react-native";
import React from "react";
import {
  Modal,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { useUser } from "../context/UserContext";

interface Props {
  visible: boolean;
  onClose: () => void;
}

export default function ProfileDropdown({ visible, onClose }: Props) {
  const { user, logout } = useUser();

  return (
    <Modal visible={visible} transparent animationType="fade">
      <TouchableWithoutFeedback onPress={onClose}>
        <View className="flex-1 relative">
          <View
            className="absolute top-[60px] right-4 w-[280px] bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden"
            style={{ elevation: 5 }}
          >
            {/* Header: User Info */}
            <View className="p-4 bg-gray-50/50 flex-row items-center border-b border-gray-100">
              <View className="w-10 h-10 rounded-full bg-[#011f4b] items-center justify-center mr-3">
                <Text className="text-white font-bold text-sm">
                  {user.avatarInitials}
                </Text>
              </View>
              <View>
                <Text className="font-bold text-gray-800 text-base">
                  {user.name}
                </Text>
                <Text className="text-gray-500 text-xs">{user.email}</Text>
              </View>
            </View>

            {/* Details Section */}
            <View className="p-4 border-b border-gray-100">
              <View className="flex-row justify-between mb-1">
                <Text className="text-gray-400 text-xs">Ngành:</Text>
                <Text className="text-gray-700 text-xs font-medium">
                  {user.industry}
                </Text>
              </View>
              <View className="flex-row justify-between">
                <Text className="text-gray-400 text-xs">Quy mô:</Text>
                <Text className="text-gray-700 text-xs font-medium">
                  {user.companySize}
                </Text>
              </View>
            </View>

            {/* Menu Items */}
            <View className="p-2">
              <TouchableOpacity className="flex-row items-center p-3 rounded-lg active:bg-gray-50">
                <User size={18} color="#4b5563" />
                <Text className="ml-3 text-gray-700 text-sm font-medium">
                  Xem hồ sơ
                </Text>
              </TouchableOpacity>

              <TouchableOpacity className="flex-row items-center p-3 rounded-lg active:bg-gray-50">
                <Settings size={18} color="#4b5563" />
                <Text className="ml-3 text-gray-700 text-sm font-medium">
                  Cài đặt
                </Text>
              </TouchableOpacity>

              <View className="h-[1px] bg-gray-100 my-1 mx-2" />

              <TouchableOpacity
                className="flex-row items-center p-3 rounded-lg active:bg-red-50"
                onPress={() => {
                  logout();
                  onClose();
                }}
              >
                <LogOut size={18} color="#dc2626" />
                <Text className="ml-3 text-red-600 text-sm font-medium">
                  Đăng xuất
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}
