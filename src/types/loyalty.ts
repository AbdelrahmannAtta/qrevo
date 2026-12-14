import type { LocalizedText } from './common';

export type LoyaltyProgramType = 'points' | 'visits' | 'tier';

export type LoyaltyTierName = 'bronze' | 'silver' | 'gold' | 'platinum';

export interface LoyaltyTierConfig {
  tier: LoyaltyTierName;
  name: LocalizedText;
  minPoints: number;
  multiplier: number;
  perks: LocalizedText[];
  accentColor: string;
}

export interface LoyaltyProgram {
  id: string;
  restaurantId: string;
  name: LocalizedText;
  enabledTypes: LoyaltyProgramType[];
  pointsPerUnit: number;
  currencyUnitAmount: number;
  visitTargetCount: number;
  visitRewardDescription: LocalizedText;
  tiers: LoyaltyTierConfig[];
  rulesSummary: LocalizedText;
}

export interface LoyaltyAccount {
  id: string;
  restaurantId: string;
  customerId: string;
  currentPoints: number;
  totalEarnedPoints: number;
  redeemedPoints: number;
  completedVisits: number;
  requiredVisits: number;
  currentTier: LoyaltyTierName;
  nextTier: LoyaltyTierName | null;
  pointsToNextTier: number;
  updatedAt: string;
}

export type LoyaltyTransactionType =
  | 'points_earned'
  | 'points_redeemed'
  | 'reward_claimed'
  | 'points_expired'
  | 'adjustment';

export interface LoyaltyTransaction {
  id: string;
  restaurantId: string;
  type: LoyaltyTransactionType;
  pointsDelta: number;
  description: LocalizedText;
  orderId?: string;
  orderNumber?: string;
  createdAt: string;
}

export type RewardType =
  | 'free_product'
  | 'discount_percentage'
  | 'fixed_discount'
  | 'free_addon'
  | 'special_offer';

export type RewardStatus = 'available' | 'redeemed' | 'locked' | 'expired';

export interface Reward {
  id: string;
  restaurantId: string;
  name: LocalizedText;
  description: LocalizedText;
  type: RewardType;
  requiredPoints?: number;
  requiredVisits?: number;
  requiredTier?: LoyaltyTierName;
  discountPercent?: number;
  discountAmount?: number;
  freeProductId?: string;
  expiresAt: string;
  isRepeatable: boolean;
  status: RewardStatus;
  terms: LocalizedText;
  imageUrl?: string;
}

export interface RewardRedemptionResult {
  success: boolean;
  redemptionId?: string;
  reward?: Reward;
  updatedPoints?: number;
  message: LocalizedText;
}

export type CouponStatus =
  | 'valid'
  | 'invalid'
  | 'expired'
  | 'min_order_not_met'
  | 'already_used';

export interface CouponValidationResult {
  isValid: boolean;
  code: string;
  status: CouponStatus;
  discountAmount: number;
  discountType?: 'percentage' | 'fixed';
  minOrderAmount?: number;
  message: LocalizedText;
}
