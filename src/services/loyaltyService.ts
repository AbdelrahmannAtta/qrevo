import { isBackendConnected } from '@/config/env';
import { MOCK_LOYALTY_PROGRAMS } from '@/data/mock/loyaltyAndEngage';
import type {
  LoyaltyAccount,
  LoyaltyProgram,
  LoyaltyTransaction,
} from '@/types';
import { apiFetch, mockDelay } from './apiClient';
import { readMockState } from './mockState';

export interface LoyaltyOverviewPayload {
  program: LoyaltyProgram | null;
  account: LoyaltyAccount | null;
  transactions: LoyaltyTransaction[];
}

export const loyaltyService = {
  async getLoyaltyOverview(restaurantId: string): Promise<LoyaltyOverviewPayload> {
    if (isBackendConnected()) {
      return apiFetch<LoyaltyOverviewPayload>(
        `/restaurants/${restaurantId}/loyalty/me`
      );
    }

    await mockDelay(180);

    const program =
      MOCK_LOYALTY_PROGRAMS.find((p) => p.restaurantId === restaurantId) ?? null;

    if (!program) {
      return {
        program: null,
        account: null,
        transactions: [],
      };
    }

    const state = readMockState();
    const account = state.loyaltyAccounts[restaurantId] ?? {
      id: `la-${restaurantId}`,
      restaurantId,
      customerId: 'guest',
      currentPoints: 0,
      totalEarnedPoints: 0,
      redeemedPoints: 0,
      completedVisits: 0,
      requiredVisits: program.visitTargetCount,
      currentTier: 'bronze',
      nextTier: program.tiers[1]?.tier ?? null,
      pointsToNextTier: program.tiers[1]?.minPoints ?? 0,
      updatedAt: new Date().toISOString(),
    };

    const transactions = state.loyaltyTransactions
      .filter((tx) => tx.restaurantId === restaurantId)
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );

    return {
      program,
      account,
      transactions,
    };
  },
};
