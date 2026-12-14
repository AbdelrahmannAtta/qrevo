'use client';

import * as React from 'react';
import { RestaurantShell } from '@/components/layout/RestaurantLayout';
import { OrderHistoryList } from '@/components/account/OrderHistoryList';

export default function OrderHistoryPage() {
  return (
    <React.Suspense fallback={<div className="min-h-dvh bg-[var(--brand-bg)]" />}>
      <RestaurantShell>
        {({ restaurant, branch, table, sessionQuery }) => (
          <OrderHistoryList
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
