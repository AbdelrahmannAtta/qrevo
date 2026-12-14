'use client';

import { Award, CheckCircle2 } from 'lucide-react';
import type { LoyaltyAccount, LoyaltyProgram } from '@/types';
import { useLanguageStore } from '@/store/useLanguageStore';
import { getDictionary, tText } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';

interface TierProgressCardProps {
  program: LoyaltyProgram;
  account: LoyaltyAccount;
}

export function TierProgressCard({ program, account }: TierProgressCardProps) {
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);

  const currentCfg =
    program.tiers.find((t) => t.tier === account.currentTier) ||
    program.tiers[0];
  const nextCfg = account.nextTier
    ? program.tiers.find((t) => t.tier === account.nextTier)
    : null;

  const progressPercent = nextCfg
    ? Math.min(
        100,
        Math.round((account.totalEarnedPoints / nextCfg.minPoints) * 100)
      )
    : 100;

  return (
    <section className="rounded-3xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-5 shadow-xs space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Award className="h-5 w-5 text-[var(--brand-accent)]" />
          <h2 className="text-base font-bold">{dict.loyalty.tierTitle}</h2>
        </div>
        <Badge tone="accent">{tText(currentCfg.name, locale)}</Badge>
      </div>

      {nextCfg ? (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-[var(--brand-text-muted)]">
            <span>
              {dict.loyalty.nextTier}:{' '}
              <strong className="text-[var(--brand-text)]">
                {tText(nextCfg.name, locale)}
              </strong>
            </span>
            <span className="font-mono-num">
              {account.pointsToNextTier} {dict.loyalty.pointsToNextTier}
            </span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--brand-surface-soft)]">
            <div
              className="h-full rounded-full bg-[var(--brand-accent)] transition-all"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      ) : (
        <p className="text-xs font-semibold text-[var(--brand-success)]">
          {dict.loyalty.maxTierReached}
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-1">
        {program.tiers.map((tier) => {
          const isCurrent = tier.tier === account.currentTier;
          return (
            <div
              key={tier.tier}
              className={cn(
                'rounded-2xl border p-3 text-xs space-y-1.5',
                isCurrent
                  ? 'border-[var(--brand-primary)] bg-[var(--brand-primary-soft)]/60'
                  : 'border-[var(--brand-border)] bg-[var(--brand-surface-soft)]'
              )}
            >
              <div className="flex items-center justify-between">
                <span className="font-extrabold">{tText(tier.name, locale)}</span>
                <span className="font-mono-num text-[11px] text-[var(--brand-text-muted)]">
                  ×{tier.multiplier}
                </span>
              </div>
              <ul className="space-y-1 text-[11px] text-[var(--brand-text-muted)]">
                {tier.perks.map((perk, idx) => (
                  <li key={idx} className="flex items-start gap-1">
                    <CheckCircle2 className="h-3 w-3 shrink-0 mt-0.5 text-[var(--brand-success)]" />
                    <span>{tText(perk, locale)}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
