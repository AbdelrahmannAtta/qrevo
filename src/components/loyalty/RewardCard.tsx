'use client';

import Image from 'next/image';
import { Calendar, Gift, Lock } from 'lucide-react';
import type { Reward } from '@/types';
import { useLanguageStore } from '@/store/useLanguageStore';
import { getDictionary, tText } from '@/lib/i18n';
import { formatDateTime } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

interface RewardCardProps {
  reward: Reward;
  isRedeeming: boolean;
  onRedeem: (reward: Reward) => void;
  onUseAtCheckout?: (reward: Reward) => void;
}

export function RewardCard({
  reward,
  isRedeeming,
  onRedeem,
  onUseAtCheckout,
}: RewardCardProps) {
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);

  const statusTone =
    reward.status === 'available'
      ? 'success'
      : reward.status === 'redeemed'
        ? 'primary'
        : reward.status === 'expired'
          ? 'error'
          : 'neutral';

  const statusText =
    reward.status === 'available'
      ? dict.menu.available
      : reward.status === 'redeemed'
        ? dict.loyalty.redeemed
        : reward.status === 'expired'
          ? dict.loyalty.expired
          : dict.loyalty.locked;

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-surface)] shadow-xs">
      {reward.imageUrl && (
        <div className="relative h-36 w-full bg-[var(--brand-surface-soft)]">
          <Image
            src={reward.imageUrl}
            alt={tText(reward.name, locale)}
            fill
            sizes="(max-width: 768px) 100vw, 400px"
            className="object-cover"
          />
          <div className="absolute top-2.5 start-2.5">
            <Badge tone={statusTone}>{statusText}</Badge>
          </div>
          {reward.requiredPoints && (
            <div className="absolute bottom-2.5 end-2.5 rounded-xl bg-black/75 px-2.5 py-1 text-xs font-bold font-mono-num text-white">
              {reward.requiredPoints} {dict.loyalty.pointsRequired}
            </div>
          )}
        </div>
      )}

      <div className="flex flex-1 flex-col justify-between p-4 gap-3">
        <div className="space-y-1.5">
          <h3 className="text-base font-bold">{tText(reward.name, locale)}</h3>
          <p className="text-xs text-[var(--brand-text-muted)] leading-relaxed">
            {tText(reward.description, locale)}
          </p>
          <p className="text-[11px] text-[var(--brand-text-subtle)] flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            {dict.loyalty.expiresOn}: {formatDateTime(reward.expiresAt, locale)}
          </p>
          <p className="text-[11px] text-[var(--brand-text-muted)]">
            <strong>{dict.loyalty.termsLabel}</strong> {tText(reward.terms, locale)}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 pt-2 border-t border-[var(--brand-border)]">
          <Button
            fullWidth={!onUseAtCheckout}
            size="sm"
            disabled={reward.status !== 'available'}
            isLoading={isRedeeming}
            onClick={() => onRedeem(reward)}
            className="flex-1"
          >
            {reward.status === 'locked' ? (
              <Lock className="h-3.5 w-3.5" />
            ) : (
              <Gift className="h-3.5 w-3.5" />
            )}
            <span>
              {reward.status === 'available' ? dict.loyalty.redeemNow : statusText}
            </span>
          </Button>

          {reward.status === 'available' && onUseAtCheckout && (
            <Button
              size="sm"
              variant="outline"
              onClick={() => onUseAtCheckout(reward)}
            >
              {dict.loyalty.useInCheckout}
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
