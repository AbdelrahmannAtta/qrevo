'use client';

import * as React from 'react';
import Link from 'next/link';
import { RestaurantShell } from '@/components/layout/RestaurantLayout';
import { RewardsGrid } from '@/components/loyalty/RewardsGrid';
import { useLanguageStore } from '@/store/useLanguageStore';
import { getDictionary } from '@/lib/i18n';
import { buildRestaurantUrl } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

function RewardsHeader({
  restaurantSlug,
  sessionQuery,
}: {
  restaurantSlug: string;
  sessionQuery: { branchId?: string; tableId?: string; token?: string };
}) {
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 className="text-xl sm:text-2xl font-extrabold">
          {dict.loyalty.rewardsTitle}
        </h1>
        <p className="text-xs sm:text-sm text-[var(--brand-text-muted)]">
          {dict.loyalty.rewardsSubtitle}
        </p>
      </div>
      <Link href={buildRestaurantUrl(restaurantSlug, 'loyalty', sessionQuery)}>
        <Button variant="outline" size="sm">
          {dict.nav.loyalty}
        </Button>
      </Link>
    </div>
  );
}

export default function RewardsPage() {
  return (
    <React.Suspense fallback={<div className="min-h-dvh bg-[var(--brand-bg)]" />}>
      <RestaurantShell>
        {({ restaurant, sessionQuery }) => (
          <div className="space-y-6">
            <RewardsHeader
              restaurantSlug={restaurant.slug}
              sessionQuery={sessionQuery}
            />
            <RewardsGrid restaurant={restaurant} sessionQuery={sessionQuery} />
          </div>
        )}
      </RestaurantShell>
    </React.Suspense>
  );
}
