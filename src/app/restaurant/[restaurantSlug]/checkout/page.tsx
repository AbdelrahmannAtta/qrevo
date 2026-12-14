'use client';

import * as React from 'react';
import { RestaurantShell } from '@/components/layout/RestaurantLayout';
import { CheckoutForm } from '@/components/checkout/CheckoutForm';

export default function CheckoutPage() {
  return (
    <React.Suspense fallback={<div className="min-h-dvh bg-[var(--brand-bg)]" />}>
      <RestaurantShell>
        {({ restaurant, branch, table, qrToken, sessionId, sessionQuery }) => (
          <CheckoutForm
            restaurant={restaurant}
            branch={branch}
            table={table}
            qrToken={qrToken}
            sessionId={sessionId}
            sessionQuery={sessionQuery}
          />
        )}
      </RestaurantShell>
    </React.Suspense>
  );
}
