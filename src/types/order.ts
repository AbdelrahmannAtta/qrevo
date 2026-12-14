import type { LocalizedText } from './common';
import type { CartSelectedAddon, PriceSummary } from './cart';
import type { OrderType, PaymentMethod } from './restaurant';

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'preparing'
  | 'ready'
  | 'served'
  | 'completed'
  | 'rejected'
  | 'cancelled';

export type PaymentStatus =
  | 'pending'
  | 'paid'
  | 'failed'
  | 'refunded'
  | 'pay_at_counter';

export interface OrderTimelineStep {
  status: OrderStatus;
  label: LocalizedText;
  description: LocalizedText;
  timestamp?: string;
  isCompleted: boolean;
  isCurrent: boolean;
}

export interface OrderItem {
  id: string;
  productId: string;
  productName: LocalizedText;
  productImage: string;
  variantId?: string;
  variantName?: LocalizedText;
  addons: CartSelectedAddon[];
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  specialInstructions?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  restaurantId: string;
  restaurantSlug: string;
  restaurantName: LocalizedText;
  branchId: string;
  branchName: LocalizedText;
  tableId?: string;
  tableNumber?: string;
  orderType: OrderType;
  status: OrderStatus;
  rejectionReason?: LocalizedText;
  cancellationReason?: LocalizedText;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  deliveryAddress?: string;
  items: OrderItem[];
  summary: PriceSummary;
  appliedCouponCode?: string;
  appliedRewardName?: LocalizedText;
  estimatedMinutes?: number;
  createdAt: string;
  updatedAt: string;
  timeline: OrderTimelineStep[];
  canReorder: boolean;
  hasReview: boolean;
  pointsEarned?: number;
}

export interface PlaceOrderPayload {
  restaurantId: string;
  branchId: string;
  tableId?: string;
  qrToken?: string;
  sessionId?: string;
  orderType: OrderType;
  paymentMethod: PaymentMethod;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  deliveryAddress?: string;
  items: {
    id: string;
    productId: string;
    variantId?: string;
    addons: CartSelectedAddon[];
    quantity: number;
    specialInstructions?: string;
  }[];
  couponCode?: string;
  rewardId?: string;
  idempotencyKey: string;
  notes?: string;
}

export interface OrderReview {
  id: string;
  orderId: string;
  restaurantId: string;
  overallRating: number;
  foodRating: number;
  serviceRating: number;
  comment?: string;
  createdAt: string;
}
