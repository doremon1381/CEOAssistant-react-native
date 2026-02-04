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
import { H4, CAPTION, BODY_SM, NAV_ITEM, AVATAR_MD } from "../styles/typography";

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
              <View className="w-10 h-10 rounded-full bg-primary items-center justify-center mr-3">
                <Text className={`${AVATAR_MD} text-white`}>
                  {user.avatarInitials}
                </Text>
              </View>
              <View>
                <Text className={H4}>
                  {user.name}
                </Text>
                <Text className={CAPTION}>{user.email}</Text>
              </View>
            </View>

            {/* Details Section */}
            <View className="p-4 border-b border-gray-100">
              <View className="flex-row justify-between mb-1">
                <Text className={CAPTION}>Ngành:</Text>
                <Text className={`${BODY_SM} font-medium`}>
                  {user.industry}
                </Text>
              </View>
              <View className="flex-row justify-between">
                <Text className={CAPTION}>Quy mô:</Text>
                <Text className={`${BODY_SM} font-medium`}>
                  {user.companySize}
                </Text>
              </View>
            </View>

            {/* Menu Items */}
            <View className="p-2">
              <TouchableOpacity className="flex-row items-center p-3 rounded-lg active:bg-gray-50">
                <User size={18} color="#4b5563" />
                <Text className={`ml-3 ${NAV_ITEM} text-text-secondary`}>
                  Xem hồ sơ
                </Text>
              </TouchableOpacity>

              <TouchableOpacity className="flex-row items-center p-3 rounded-lg active:bg-gray-50">
                <Settings size={18} color="#4b5563" />
                <Text className={`ml-3 ${NAV_ITEM} text-text-secondary`}>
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
                <Text className={`ml-3 ${NAV_ITEM} text-destructive`}>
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
