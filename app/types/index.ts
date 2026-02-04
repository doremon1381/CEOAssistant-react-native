// src/types/index.ts
export type NotificationType = "report" | "system" | "payment";

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  type: NotificationType;
  isRead: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  industry: string;
  companySize: string;
  avatarInitials: string;
}
