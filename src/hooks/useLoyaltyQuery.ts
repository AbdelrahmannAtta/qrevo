'use client';

import { useQuery } from '@tanstack/react-query';
import { loyaltyService, rewardService, notificationService } from '@/services';

export function useLoyaltyQuery(restaurantId?: string) {
  return useQuery({
    queryKey: ['loyalty-overview', restaurantId],
    queryFn: () => loyaltyService.getLoyaltyOverview(restaurantId!),
    enabled: Boolean(restaurantId),
  });
}

export function useRewardsQuery(restaurantId?: string) {
  return useQuery({
    queryKey: ['restaurant-rewards', restaurantId],
    queryFn: () => rewardService.getRewards(restaurantId!),
    enabled: Boolean(restaurantId),
  });
}

export function useNotificationsQuery(restaurantId?: string) {
  return useQuery({
    queryKey: ['restaurant-notifications', restaurantId],
    queryFn: () => notificationService.getNotifications(restaurantId!),
    enabled: Boolean(restaurantId),
  });
}
