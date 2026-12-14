'use client';

import * as React from 'react';
import { RestaurantShell } from '@/components/layout/RestaurantLayout';
import { LoyaltyDashboardView } from '@/components/loyalty/LoyaltyDashboardView';

export default function LoyaltyPage() {
  return (
    <React.Suspense fallback={<div className="min-h-dvh bg-[var(--brand-bg)]" />}>
      <RestaurantShell>
        {({ restaurant, sessionQuery }) => (
          <LoyaltyDashboardView
            restaurant={restaurant}
            sessionQuery={sessionQuery}
          />
        )}
      </RestaurantShell>
    </React.Suspense>
  );
}
