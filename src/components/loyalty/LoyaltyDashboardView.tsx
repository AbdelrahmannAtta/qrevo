'use client';

import Link from 'next/link';
import { Award, Info } from 'lucide-react';
import type { Restaurant } from '@/types';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useLoyaltyQuery } from '@/hooks/useLoyaltyQuery';
import { getDictionary, tText } from '@/lib/i18n';
import { buildRestaurantUrl } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/Skeleton';
import { PointsBalance } from './PointsBalance';
import { VisitProgress } from './VisitProgress';
import { TierProgressCard } from './TierProgressCard';
import { RewardsGrid } from './RewardsGrid';
import { LoyaltyHistoryList } from './LoyaltyHistoryList';

interface LoyaltyDashboardViewProps {
  restaurant: Restaurant;
  sessionQuery: { branchId?: string; tableId?: string; token?: string };
}

export function LoyaltyDashboardView({
  restaurant,
  sessionQuery,
}: LoyaltyDashboardViewProps) {
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);

  const { data, isLoading } = useLoyaltyQuery(
    restaurant.loyaltyEnabled ? restaurant.id : undefined
  );

  if (!restaurant.loyaltyEnabled) {
    return (
      <EmptyState
        icon={<Award className="h-8 w-8" />}
        title={dict.loyalty.title}
        description={dict.loyalty.independentNote}
        action={
          <Link href={buildRestaurantUrl(restaurant.slug, 'menu', sessionQuery)}>
            <Button>{dict.common.backToMenu}</Button>
          </Link>
        }
      />
    );
  }

  if (isLoading || !data) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-44 w-full rounded-3xl" />
        <Skeleton className="h-40 w-full rounded-3xl" />
      </div>
    );
  }

  const { program, account, transactions } = data;
  if (!program || !account) return null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold">
            {dict.loyalty.title}
          </h1>
          <p className="text-xs sm:text-sm text-[var(--brand-text-muted)]">
            {dict.loyalty.subtitle}
          </p>
        </div>
        <Link href={buildRestaurantUrl(restaurant.slug, 'rewards', sessionQuery)}>
          <Button variant="outline" size="sm">
            {dict.nav.rewards}
          </Button>
        </Link>
      </div>

      <div className="flex items-start gap-2.5 rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-surface)] px-4 py-3 text-xs text-[var(--brand-text-muted)]">
        <Info className="h-4 w-4 shrink-0 text-[var(--brand-primary)] mt-0.5" />
        <div>
          <p className="font-semibold text-[var(--brand-text)]">
            {dict.loyalty.independentNote}
          </p>
          <p className="mt-0.5">{tText(program.rulesSummary, locale)}</p>
        </div>
      </div>

      {program.enabledTypes.includes('points') && (
        <PointsBalance
          program={program}
          account={account}
          restaurant={restaurant}
        />
      )}

      {program.enabledTypes.includes('visits') && (
        <VisitProgress program={program} account={account} />
      )}

      {program.enabledTypes.includes('tier') && (
        <TierProgressCard program={program} account={account} />
      )}

      <section className="space-y-3">
        <div>
          <h2 className="text-lg font-extrabold">{dict.loyalty.rewardsTitle}</h2>
          <p className="text-xs text-[var(--brand-text-muted)]">
            {dict.loyalty.rewardsSubtitle}
          </p>
        </div>
        <RewardsGrid restaurant={restaurant} sessionQuery={sessionQuery} />
      </section>

      <LoyaltyHistoryList transactions={transactions} />
    </div>
  );
}
