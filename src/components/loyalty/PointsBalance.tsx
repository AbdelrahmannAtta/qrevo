'use client';

import { Coins, Sparkles, TrendingUp } from 'lucide-react';
import type { LoyaltyAccount, LoyaltyProgram, Restaurant } from '@/types';
import { useLanguageStore } from '@/store/useLanguageStore';
import { getDictionary, tText } from '@/lib/i18n';

interface PointsBalanceProps {
  program: LoyaltyProgram;
  account: LoyaltyAccount;
  restaurant: Restaurant;
}

export function PointsBalance({
  program,
  account,
  restaurant,
}: PointsBalanceProps) {
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);

  return (
    <section className="rounded-3xl border border-[var(--brand-border)] bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-secondary)] p-6 text-white shadow-md space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-white/80 flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5" />
            {tText(program.name, locale)}
          </p>
          <p className="mt-1 text-3xl sm:text-4xl font-extrabold font-mono-num">
            {account.currentPoints}{' '}
            <span className="text-base font-semibold text-white/85">
              {locale === 'ar' ? 'نقطة' : 'pts'}
            </span>
          </p>
        </div>

        <div className="rounded-2xl bg-white/15 backdrop-blur-xs px-3.5 py-2 text-xs">
          <p className="text-white/75">{dict.loyalty.conversionRate}</p>
          <p className="font-bold font-mono-num">
            {program.pointsPerUnit} {locale === 'ar' ? 'نقطة' : 'pts'} /{' '}
            {program.currencyUnitAmount} {tText(restaurant.currencySymbol, locale)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 pt-2 border-t border-white/20 text-xs">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-white/80 shrink-0" />
          <div>
            <p className="text-white/75">{dict.loyalty.totalEarned}</p>
            <p className="font-bold text-sm font-mono-num">
              {account.totalEarnedPoints}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Coins className="h-4 w-4 text-white/80 shrink-0" />
          <div>
            <p className="text-white/75">{dict.loyalty.redeemedPoints}</p>
            <p className="font-bold text-sm font-mono-num">
              {account.redeemedPoints}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
