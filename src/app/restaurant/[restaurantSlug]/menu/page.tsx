'use client';

import * as React from 'react';
import { RestaurantShell } from '@/components/layout/RestaurantLayout';
import { MenuPageView } from '@/components/menu/MenuPageView';

export default function RestaurantMenuPage() {
  return (
    <React.Suspense fallback={<div className="min-h-dvh bg-[var(--brand-bg)]" />}>
      <RestaurantShell>
        {({ restaurant, branch, table, sessionQuery }) => (
          <MenuPageView
            restaurant={restaurant}
            branch={branch}
            table={table}
            sessionQuery={sessionQuery}
          />
        )}
      </RestaurantShell>
    </React.Suspense>
  );
}
