'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ClipboardList, Eye, RefreshCw } from 'lucide-react';
import { orderService } from '@/services';
import type { Order, Restaurant } from '@/types';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useCartStore } from '@/store/useCartStore';
import { useToastStore } from '@/store/useToastStore';
import { useOrderHistoryQuery } from '@/hooks/useOrderTracking';
import { getDictionary, tText } from '@/lib/i18n';
import {
  buildRestaurantUrl,
  formatCurrency,
  formatDateTime,
} from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/Skeleton';

interface OrderHistoryListProps {
  restaurant: Restaurant;
  branchId: string;
  tableId?: string;
  sessionQuery: { branchId?: string; tableId?: string; token?: string };
}

export function OrderHistoryList({
  restaurant,
  branchId,
  tableId,
  sessionQuery,
}: OrderHistoryListProps) {
  const router = useRouter();
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);
  const pushToast = useToastStore((s) => s.pushToast);
  const addItem = useCartStore((s) => s.addItem);

  const { data: orders = [], isLoading } = useOrderHistoryQuery(restaurant.id);
  const [reorderingId, setReorderingId] = React.useState<string | null>(null);

  const statusLabelMap = {
    pending: dict.order.statusPending,
    confirmed: dict.order.statusConfirmed,
    preparing: dict.order.statusPreparing,
    ready: dict.order.statusReady,
    served: dict.order.statusServed,
    completed: dict.order.statusCompleted,
    rejected: dict.order.statusRejected,
    cancelled: dict.order.statusCancelled,
  };

  const handleReorder = async (order: Order) => {
    setReorderingId(order.id);
    try {
      const { availableItems, unavailableNames } =
        await orderService.buildReorderCartItems(restaurant.id, order);

      if (availableItems.length === 0) {
        pushToast({
          type: 'error',
          title: dict.account.reorderUnavailableError,
        });
        return;
      }

      for (const item of availableItems) {
        addItem(
          {
            restaurantId: restaurant.id,
            restaurantSlug: restaurant.slug,
            branchId,
            tableId,
          },
          item
        );
      }

      if (unavailableNames.length > 0) {
        pushToast({
          type: 'warning',
          title: dict.account.reorderPartialWarning,
          description: unavailableNames
            .map((n) => tText(n, locale))
            .join('، '),
        });
      } else {
        pushToast({
          type: 'success',
          title: dict.account.reorderSuccess,
        });
      }

      router.push(buildRestaurantUrl(restaurant.slug, 'cart', sessionQuery));
    } finally {
      setReorderingId(null);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-3">
        <Skeleton className="h-32 w-full rounded-2xl" />
        <Skeleton className="h-32 w-full rounded-2xl" />
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <EmptyState
        icon={<ClipboardList className="h-8 w-8" />}
        title={dict.account.noOrdersTitle}
        description={dict.account.noOrdersDesc}
        action={
          <Link href={buildRestaurantUrl(restaurant.slug, 'menu', sessionQuery)}>
            <Button>{dict.cart.browseMenu}</Button>
          </Link>
        }
      />
    );
  }

  return (
    <div className="space-y-4">
      <h1 className="text-xl sm:text-2xl font-extrabold">
        {dict.account.orderHistory}
      </h1>
      <div className="space-y-3">
        {orders.map((order) => {
          const tone =
            order.status === 'completed'
              ? 'success'
              : order.status === 'rejected' || order.status === 'cancelled'
                ? 'error'
                : 'primary';

          return (
            <div
              key={order.id}
              className="rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-4 sm:p-5 space-y-3 shadow-xs"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-base font-extrabold font-mono-num">
                      #{order.orderNumber}
                    </span>
                    <Badge tone={tone}>{statusLabelMap[order.status]}</Badge>
                  </div>
                  <p className="mt-0.5 text-xs text-[var(--brand-text-muted)]">
                    {tText(order.restaurantName, locale)} •{' '}
                    {formatDateTime(order.createdAt, locale)}
                  </p>
                </div>
                <span className="text-base font-extrabold font-mono-num text-[var(--brand-primary)]">
                  {formatCurrency(
                    order.summary.totalAmount,
                    order.summary.currencySymbol,
                    locale
                  )}
                </span>
              </div>

              <p className="text-xs text-[var(--brand-text-muted)] line-clamp-1">
                {order.items
                  .map((i) => `${i.quantity}× ${tText(i.productName, locale)}`)
                  .join(' • ')}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--brand-border)]">
                <Link
                  href={buildRestaurantUrl(
                    restaurant.slug,
                    `order/${order.id}`,
                    sessionQuery
                  )}
                >
                  <Button variant="outline" size="sm">
                    <Eye className="h-3.5 w-3.5" />
                    {dict.account.viewDetails}
                  </Button>
                </Link>
                {order.canReorder && (
                  <Button
                    variant="secondary"
                    size="sm"
                    isLoading={reorderingId === order.id}
                    onClick={() => handleReorder(order)}
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    {dict.order.reorder}
                  </Button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
