// data/consultingMock.ts

export interface Expert {
  id: string;
  name: string;
  initials: string;
  specialty: string;
  category: string;
  isOnline: boolean;
  rating: number;
}

export interface ChatThread {
  id: string;
  sender: string;
  initials: string;
  lastMessage: string;
  time: string;
  tags: string[];
  unreadCount: number;
  isOnline: boolean;
  isBot?: boolean; // To distinguish the AI Assistant
}

export const CATEGORIES = [
  "Tất cả",
  "Phân tích tài chính",
  "Kế toán & Thuế",
  "Đầu tư & Tăng trưởng",
  "Quản trị rủi ro",
];
export const TAGS = [
  "Tất cả",
  "#BCTC",
  "#Q42024",
  "#ChiPhí",
  "#Thuế2024",
  "#TốiƯu",
];

export const generateExperts = (): Expert[] => [
  {
    id: "1",
    name: "Nguyễn Văn A",
    initials: "N",
    specialty: "Chuyên gia tài chính",
    category: "Phân tích tài chính",
    isOnline: true,
    rating: 4.8,
  },
  {
    id: "2",
    name: "Hoàng Minh E",
    initials: "H",
    specialty: "Phân tích tài chính cao cấp",
    category: "Phân tích tài chính",
    isOnline: true,
    rating: 4.9,
  },
  {
    id: "3",
    name: "Trần Thị B",
    initials: "T",
    specialty: "Kế toán trưởng",
    category: "Kế toán & Thuế",
    isOnline: false,
    rating: 4.7,
  },
  {
    id: "4",
    name: "Lê Minh C",
    initials: "L",
    specialty: "Cố vấn đầu tư",
    category: "Đầu tư & Tăng trưởng",
    isOnline: true,
    rating: 5.0,
  },
  {
    id: "5",
    name: "Phạm Văn D",
    initials: "P",
    specialty: "Quản trị rủi ro",
    category: "Quản trị rủi ro",
    isOnline: false,
    rating: 4.6,
  },
  // ... generating more to ensure scroll
  {
    id: "6",
    name: "Đỗ Thị F",
    initials: "D",
    specialty: "Tư vấn thuế",
    category: "Kế toán & Thuế",
    isOnline: true,
    rating: 4.8,
  },
];

export const generateChats = (): ChatThread[] => [
  {
    id: "c1",
    sender: "CEO AI Assistant",
    initials: "AI",
    lastMessage: "Tôi đã phân tích báo cáo tài chính Q4...",
    time: "10:30",
    tags: ["#BCTC", "#Q42024"],
    unreadCount: 2,
    isOnline: true,
    isBot: true,
  },
  {
    id: "c2",
    sender: "Nguyễn Văn A - Chuyên gia",
    initials: "N",
    lastMessage: "Tôi đề xuất bạn nên tối ưu hóa chi phí vận hành...",
    time: "Hôm qua",
    tags: ["#ChiPhí", "#TốiƯu"],
    unreadCount: 1,
    isOnline: true,
  },
  {
    id: "c3",
    sender: "Trần Thị B - Kế toán trưởng",
    initials: "T",
    lastMessage: "Báo cáo thuế đã được hoàn tất, vui lòng kiểm tra.",
    time: "2 ngày trước",
    tags: ["#Thuế2024", "#KhaiThuế"],
    unreadCount: 0,
    isOnline: false,
  },
  {
    id: "c4",
    sender: "Lê Minh C - Cố vấn",
    initials: "L",
    lastMessage: "Chiến lược đầu tư cho quý 1 năm sau cần xem xét lại.",
    time: "3 ngày trước",
    tags: ["#ĐầuTu", "#Q12024"],
    unreadCount: 0,
    isOnline: true,
  },
  {
    id: "c5",
    sender: "Phòng Kế Toán",
    initials: "KT",
    lastMessage: "Đã cập nhật bảng lương tháng 12.",
    time: "4 ngày trước",
    tags: ["#ChiPhí", "#Luong"],
    unreadCount: 5,
    isOnline: false,
  },
];
