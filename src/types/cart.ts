import type { LocalizedText } from './common';

export interface CartSelectedAddon {
  groupId: string;
  groupName: LocalizedText;
  addonId: string;
  addonName: LocalizedText;
  price: number;
}

export interface CartItem {
  id: string;
  restaurantId: string;
  productId: string;
  productName: LocalizedText;
  productImage: string;
  variantId?: string;
  variantName?: LocalizedText;
  unitBasePrice: number;
  addons: CartSelectedAddon[];
  unitTotalPrice: number;
  quantity: number;
  totalPrice: number;
  specialInstructions?: string;
  addedAt: string;
}

export interface AppliedCoupon {
  code: string;
  discountAmount: number;
  discountType: 'percentage' | 'fixed';
  description: LocalizedText;
}

export interface AppliedReward {
  rewardId: string;
  redemptionId?: string;
  rewardName: LocalizedText;
  discountAmount: number;
  freeProductId?: string;
  description: LocalizedText;
}

export interface PriceSummary {
  subtotal: number;
  itemDiscounts: number;
  couponDiscount: number;
  loyaltyDiscount: number;
  taxAmount: number;
  taxRate: number;
  taxLabel: LocalizedText;
  serviceChargeAmount: number;
  serviceChargeRate: number;
  serviceChargeLabel: LocalizedText;
  deliveryFee: number;
  totalAmount: number;
  currencyCode: string;
  currencySymbol: LocalizedText;
}

export interface CartValidationIssue {
  itemId: string;
  productId: string;
  type: 'unavailable' | 'price_changed' | 'option_unavailable';
  message: LocalizedText;
  oldPrice?: number;
  newPrice?: number;
}

export interface CartValidationResult {
  isValid: boolean;
  issues: CartValidationIssue[];
  summary: PriceSummary;
  validatedItems: CartItem[];
}
