'use client';

import * as React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ClipboardList } from 'lucide-react';
import { RestaurantShell } from '@/components/layout/RestaurantLayout';
import { useOrderTracking } from '@/hooks/useOrderTracking';
import { useLanguageStore } from '@/store/useLanguageStore';
import { getDictionary } from '@/lib/i18n';
import { buildRestaurantUrl } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { ErrorState } from '@/components/ui/ErrorState';
import { Skeleton } from '@/components/ui/Skeleton';
import { OrderTrackingCard } from '@/components/order/OrderTrackingCard';

function OrderTrackingPageContent({
  restaurant,
  sessionQuery,
}: Parameters<React.ComponentProps<typeof RestaurantShell>['children']>[0]) {
  const params = useParams<{ orderId: string }>();
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);

  const { data: order, isLoading } = useOrderTracking(params?.orderId || '');

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-44 w-full rounded-3xl" />
        <Skeleton className="h-72 w-full rounded-3xl" />
      </div>
    );
  }

  if (!order) {
    return (
      <ErrorState
        icon={<ClipboardList className="h-7 w-7" />}
        title={dict.order.notFoundTitle}
        description={dict.order.notFoundDesc}
        secondaryAction={
          <Link href={buildRestaurantUrl(restaurant.slug, 'menu', sessionQuery)}>
            <Button>{dict.common.backToMenu}</Button>
          </Link>
        }
      />
    );
  }

  return (
    <OrderTrackingCard
      order={order}
      restaurant={restaurant}
      sessionQuery={sessionQuery}
    />
  );
}

export default function OrderTrackingPage() {
  return (
    <React.Suspense fallback={<div className="min-h-dvh bg-[var(--brand-bg)]" />}>
      <RestaurantShell>
        {(ctx) => <OrderTrackingPageContent {...ctx} />}
      </RestaurantShell>
    </React.Suspense>
  );
}
