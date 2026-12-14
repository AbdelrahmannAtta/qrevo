'use client';

import * as React from 'react';
import { RestaurantShell } from '@/components/layout/RestaurantLayout';
import { FavoritesGrid } from '@/components/account/FavoritesGrid';

export default function FavoritesPage() {
  return (
    <React.Suspense fallback={<div className="min-h-dvh bg-[var(--brand-bg)]" />}>
      <RestaurantShell>
        {({ restaurant, branch, table, sessionQuery }) => (
          <FavoritesGrid
            restaurant={restaurant}
            branchId={branch.id}
            tableId={table?.id}
            sessionQuery={sessionQuery}
          />
        )}
      </RestaurantShell>
    </React.Suspense>
  );
}
