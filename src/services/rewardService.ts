import { isBackendConnected } from '@/config/env';
import type { Reward, RewardRedemptionResult } from '@/types';
import { apiFetch, mockDelay } from './apiClient';
import { readMockState, writeMockState } from './mockState';

export const rewardService = {
  async getRewards(restaurantId: string): Promise<Reward[]> {
    if (isBackendConnected()) {
      return apiFetch<Reward[]>(`/restaurants/${restaurantId}/rewards`);
    }
    await mockDelay(160);
    const state = readMockState();
    const account = state.loyaltyAccounts[restaurantId];

    return state.rewards
      .filter((r) => r.restaurantId === restaurantId)
      .map((reward) => {
        if (reward.status === 'redeemed' && !reward.isRepeatable) {
          return reward;
        }
        if (new Date(reward.expiresAt).getTime() < Date.now()) {
          return { ...reward, status: 'expired' as const };
        }
        if (
          reward.requiredPoints &&
          (!account || account.currentPoints < reward.requiredPoints)
        ) {
          return { ...reward, status: 'locked' as const };
        }
        return { ...reward, status: 'available' as const };
      });
  },

  async redeemReward(
    restaurantId: string,
    rewardId: string
  ): Promise<RewardRedemptionResult> {
    if (isBackendConnected()) {
      return apiFetch<RewardRedemptionResult>(
        `/restaurants/${restaurantId}/rewards/${rewardId}/redeem`,
        { method: 'POST' }
      );
    }

    await mockDelay(260);
    const state = readMockState();
    const rewardIndex = state.rewards.findIndex(
      (r) => r.id === rewardId && r.restaurantId === restaurantId
    );
    const account = state.loyaltyAccounts[restaurantId];

    if (rewardIndex === -1 || !account) {
      return {
        success: false,
        message: {
          ar: 'المكافأة غير متاحة أو لم يتم العثور على حساب الولاء.',
          en: 'Reward or loyalty account not found.',
        },
      };
    }

    const reward = state.rewards[rewardIndex];
    if (new Date(reward.expiresAt).getTime() < Date.now()) {
      return {
        success: false,
        message: {
          ar: 'انتهت صلاحية هذه المكافأة.',
          en: 'This reward has expired.',
        },
      };
    }

    if (reward.status === 'redeemed' && !reward.isRepeatable) {
      return {
        success: false,
        message: {
          ar: 'تم استخدام هذه المكافأة مسبقًا وهي غير قابلة للتكرار.',
          en: 'This single-use reward has already been redeemed.',
        },
      };
    }

    const cost = reward.requiredPoints ?? 0;
    if (account.currentPoints < cost) {
      return {
        success: false,
        message: {
          ar: `نقاطك الحالية (${account.currentPoints}) غير كافية لاستبدال هذه المكافأة (${cost}).`,
          en: `Insufficient points (${account.currentPoints}/${cost}).`,
        },
      };
    }

    const updatedAccount = {
      ...account,
      currentPoints: account.currentPoints - cost,
      redeemedPoints: account.redeemedPoints + cost,
      updatedAt: new Date().toISOString(),
    };

    const updatedReward: Reward = {
      ...reward,
      status: reward.isRepeatable ? 'available' : 'redeemed',
    };

    const nextRewards = [...state.rewards];
    nextRewards[rewardIndex] = updatedReward;

    const tx = {
      id: `lt-${Date.now()}`,
      restaurantId,
      type: 'points_redeemed' as const,
      pointsDelta: -cost,
      description: {
        ar: `استبدال مكافأة: ${reward.name.ar}`,
        en: `Redeemed reward: ${reward.name.en}`,
      },
      createdAt: new Date().toISOString(),
    };

    writeMockState({
      ...state,
      loyaltyAccounts: {
        ...state.loyaltyAccounts,
        [restaurantId]: updatedAccount,
      },
      rewards: nextRewards,
      loyaltyTransactions: [tx, ...state.loyaltyTransactions],
    });

    return {
      success: true,
      redemptionId: `red-${Date.now()}`,
      reward: updatedReward,
      updatedPoints: updatedAccount.currentPoints,
      message: {
        ar: 'تم استبدال المكافأة بنجاح وتأكيدها من الخادم.',
        en: 'Reward redeemed and confirmed by server.',
      },
    };
  },
};
