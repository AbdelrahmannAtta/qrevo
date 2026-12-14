import type { Locale, LocalizedText } from './common';

export interface Customer {
  id: string;
  fullName: string;
  phone: string;
  email?: string;
  avatarUrl?: string;
  preferredLanguage: Locale;
  createdAt: string;
}

export interface AuthSession {
  customer: Customer;
  isAuthenticated: boolean;
  authenticatedAt: string;
}

export type NotificationType =
  | 'order_confirmed'
  | 'order_preparing'
  | 'order_ready'
  | 'order_completed'
  | 'reward_earned'
  | 'new_reward'
  | 'coupon_received'
  | 'special_offer';

export interface AppNotification {
  id: string;
  restaurantId: string;
  type: NotificationType;
  title: LocalizedText;
  description: LocalizedText;
  timestamp: string;
  isRead: boolean;
  relatedOrderId?: string;
  actionUrl?: string;
}

export type ServiceRequestType =
  | 'call_waiter'
  | 'request_bill'
  | 'request_assistance';

export interface ServiceRequest {
  id: string;
  restaurantId: string;
  branchId: string;
  tableId?: string;
  tableNumber?: string;
  type: ServiceRequestType;
  note?: string;
  status: 'sent' | 'acknowledged' | 'completed';
  createdAt: string;
  cooldownUntil: string;
}
