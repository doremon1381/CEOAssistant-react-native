import { NotificationItem, UserProfile } from "../types";

export const mockUser: UserProfile = {
  id: "u1",
  name: "User",
  email: "okai2@gmail.com",
  industry: "Technology",
  companySize: "50-200 employees",
  avatarInitials: "US",
};

export const generateNotifications = (): NotificationItem[] => {
  return Array.from({ length: 10 }).map((_, i) => ({
    id: `notif-${i}`,
    title:
      i % 3 === 0
        ? "Báo cáo tài chính mới"
        : i % 3 === 1
          ? "Cập nhật hệ thống"
          : "Nhắc nhở thanh toán",
    message:
      i % 3 === 0
        ? "Báo cáo tháng 12 đã sẵn sàng để xem"
        : i % 3 === 1
          ? "Phiên bản 2.1.0 đã được cài đặt thành công"
          : `Hóa đơn #${1234 + i} sẽ đến hạn trong 3 ngày`,
    time: i === 0 ? "39 phút trước" : `${i + 2} giờ trước`,
    type: i % 3 === 0 ? "report" : i % 3 === 1 ? "system" : "payment",
    isRead: i > 2,
  }));
};

export default { mockUser, generateNotifications };
