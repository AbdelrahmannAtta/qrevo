'use client';

import * as React from 'react';
import { RestaurantShell } from '@/components/layout/RestaurantLayout';
import { CartPageView } from '@/components/cart/CartPageView';

export default function CartPage() {
  return (
    <React.Suspense fallback={<div className="min-h-dvh bg-[var(--brand-bg)]" />}>
      <RestaurantShell>
        {({ restaurant, branch, table, sessionQuery }) => (
          <CartPageView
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
