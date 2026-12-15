'use client';

import * as React from 'react';
import { RestaurantShell } from '@/components/layout/RestaurantLayout';
import { MenuPageView } from '@/components/menu/MenuPageView';

export default function RestaurantMenuPage() {
  return (
    <React.Suspense fallback={<div className="min-h-dvh bg-[var(--brand-bg)]" />}>
      <RestaurantShell>
        {({ restaurant, table }) => (
          <MenuPageView restaurant={restaurant} table={table} />
        )}
      </RestaurantShell>
    </React.Suspense>
  );
}
