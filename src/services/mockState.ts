import {
  MOCK_INITIAL_NOTIFICATIONS,
  MOCK_INITIAL_ORDERS,
  MOCK_LOYALTY_ACCOUNTS,
  MOCK_LOYALTY_TRANSACTIONS,
  MOCK_REWARDS,
} from '@/data/mock/loyaltyAndEngage';
import type {
  AppNotification,
  LoyaltyAccount,
  LoyaltyTransaction,
  Order,
  OrderReview,
  Reward,
} from '@/types';

const STORAGE_KEY = 'qrevo-mock-backend-state-v1';

interface MockBackendState {
  orders: Order[];
  reviews: OrderReview[];
  loyaltyAccounts: Record<string, LoyaltyAccount>;
  loyaltyTransactions: LoyaltyTransaction[];
  rewards: Reward[];
  notifications: AppNotification[];
  usedCouponCodes: string[];
  idempotencyMap: Record<string, string>;
}

function getInitialState(): MockBackendState {
  return {
    orders: structuredClone(MOCK_INITIAL_ORDERS),
    reviews: [],
    loyaltyAccounts: structuredClone(MOCK_LOYALTY_ACCOUNTS),
    loyaltyTransactions: structuredClone(MOCK_LOYALTY_TRANSACTIONS),
    rewards: structuredClone(MOCK_REWARDS),
    notifications: structuredClone(MOCK_INITIAL_NOTIFICATIONS),
    usedCouponCodes: [],
    idempotencyMap: {},
  };
}

let memoryState: MockBackendState | null = null;

export function readMockState(): MockBackendState {
  if (typeof window === 'undefined') {
    if (!memoryState) memoryState = getInitialState();
    return memoryState;
  }
  if (memoryState) return memoryState;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      memoryState = JSON.parse(raw) as MockBackendState;
      return memoryState;
    }
  } catch {
    // Fallback to initial state if storage unavailable
  }
  memoryState = getInitialState();
  return memoryState;
}

export function writeMockState(next: MockBackendState): void {
  memoryState = next;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors in private browsing
    }
  }
}
