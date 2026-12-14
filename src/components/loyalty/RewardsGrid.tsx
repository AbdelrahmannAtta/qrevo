'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { rewardService } from '@/services';
import type { Restaurant, Reward } from '@/types';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useCartStore } from '@/store/useCartStore';
import { useToastStore } from '@/store/useToastStore';
import { useRewardsQuery } from '@/hooks/useLoyaltyQuery';
import { getDictionary, tText } from '@/lib/i18n';
import { buildRestaurantUrl } from '@/lib/utils';
import { Skeleton } from '@/components/ui/Skeleton';
import { RewardCard } from './RewardCard';

interface RewardsGridProps {
  restaurant: Restaurant;
  sessionQuery: { branchId?: string; tableId?: string; token?: string };
}

export function RewardsGrid({ restaurant, sessionQuery }: RewardsGridProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);
  const pushToast = useToastStore((s) => s.pushToast);
  const setAppliedReward = useCartStore((s) => s.setAppliedReward);

  const { data: rewards = [], isLoading } = useRewardsQuery(restaurant.id);
  const [redeemingId, setRedeemingId] = React.useState<string | null>(null);

  const handleRedeem = async (reward: Reward) => {
    setRedeemingId(reward.id);
    try {
      const res = await rewardService.redeemReward(restaurant.id, reward.id);
      if (res.success) {
        pushToast({
          type: 'success',
          title: dict.loyalty.redeemSuccessTitle,
          description: tText(res.message, locale),
        });
        queryClient.invalidateQueries({ queryKey: ['loyalty-overview'] });
        queryClient.invalidateQueries({ queryKey: ['restaurant-rewards'] });
      } else {
        pushToast({
          type: 'error',
          title: dict.loyalty.redeemFailedTitle,
          description: tText(res.message, locale),
        });
      }
    } finally {
      setRedeemingId(null);
    }
  };

  const handleUseAtCheckout = (reward: Reward) => {
    setAppliedReward({
      rewardId: reward.id,
      rewardName: reward.name,
      discountAmount: reward.discountAmount ?? 0,
      freeProductId: reward.freeProductId,
      description: reward.description,
    });
    router.push(buildRestaurantUrl(restaurant.slug, 'checkout', sessionQuery));
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Skeleton className="h-72 rounded-2xl" />
        <Skeleton className="h-72 rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {rewards.map((reward) => (
        <RewardCard
          key={reward.id}
          reward={reward}
          isRedeeming={redeemingId === reward.id}
          onRedeem={handleRedeem}
          onUseAtCheckout={handleUseAtCheckout}
        />
      ))}
    </div>
  );
}
