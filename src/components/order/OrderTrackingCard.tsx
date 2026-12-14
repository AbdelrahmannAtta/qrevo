'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import {
  BellRing,
  CheckCircle2,
  Clock,
  Phone,
  Radio,
  Receipt,
  RefreshCw,
  Star,
  UtensilsCrossed,
} from 'lucide-react';
import { orderService, tableService } from '@/services';
import type { Order, Restaurant } from '@/types';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useCartStore } from '@/store/useCartStore';
import { useSessionStore } from '@/store/useSessionStore';
import { useToastStore } from '@/store/useToastStore';
import { getDictionary, tText } from '@/lib/i18n';
import {
  buildRestaurantUrl,
  formatCurrency,
  formatDateTime,
} from '@/lib/utils';
import { isBackendConnected } from '@/config/env';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { CartSummary } from '@/components/cart/CartSummary';
import { OrderStatusTimeline } from './OrderStatusTimeline';
import { OrderReviewModal } from './OrderReviewModal';

interface OrderTrackingCardProps {
  order: Order;
  restaurant: Restaurant;
  sessionQuery: { branchId?: string; tableId?: string; token?: string };
}

export function OrderTrackingCard({
  order,
  restaurant,
  sessionQuery,
}: OrderTrackingCardProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);
  const pushToast = useToastStore((s) => s.pushToast);

  const addItem = useCartStore((s) => s.addItem);
  const recordServiceRequest = useSessionStore((s) => s.recordServiceRequest);
  const getRemainingCooldownSeconds = useSessionStore(
    (s) => s.getRemainingCooldownSeconds
  );

  const [isReviewOpen, setIsReviewOpen] = React.useState(false);
  const [isReordering, setIsReordering] = React.useState(false);

  const isTerminal =
    order.status === 'completed' ||
    order.status === 'rejected' ||
    order.status === 'cancelled';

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

  const paymentLabelMap = {
    pending: dict.order.paymentPending,
    paid: dict.order.paymentPaid,
    failed: dict.order.paymentFailed,
    refunded: dict.order.paymentRefunded,
    pay_at_counter: dict.order.paymentAtCounter,
  };

  const handleQuickService = async (type: 'request_assistance' | 'request_bill') => {
    const remaining = getRemainingCooldownSeconds(type);
    if (remaining > 0) {
      pushToast({
        type: 'warning',
        title: `${dict.services.cooldownActive} ${remaining}s`,
      });
      return;
    }
    const req = await tableService.sendServiceRequest({
      restaurantId: restaurant.id,
      branchId: order.branchId,
      tableId: order.tableId,
      tableNumber: order.tableNumber,
      type,
    });
    recordServiceRequest(req);
    pushToast({
      type: 'success',
      title: dict.services.requestSent,
    });
  };

  const handleReorder = async () => {
    setIsReordering(true);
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
            branchId: order.branchId,
            tableId: order.tableId,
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
      setIsReordering(false);
    }
  };

  const handleSimulateNext = () => {
    const updated = orderService.advanceMockOrderStatus(order.id);
    if (updated) {
      queryClient.setQueryData(['order', order.id], updated);
      queryClient.invalidateQueries({ queryKey: ['loyalty-overview'] });
      queryClient.invalidateQueries({ queryKey: ['restaurant-notifications'] });
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Confirmation Header */}
      <section className="rounded-3xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-5 sm:p-7 shadow-sm space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              {!isTerminal ? (
                <Badge tone="primary">
                  <Radio className="h-3.5 w-3.5 animate-pulse" />
                  {dict.order.liveTrackingBadge}
                </Badge>
              ) : order.status === 'completed' ? (
                <Badge tone="success">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {statusLabelMap[order.status]}
                </Badge>
              ) : (
                <Badge tone="error">{statusLabelMap[order.status]}</Badge>
              )}
              {!isTerminal && (
                <span className="text-xs text-[var(--brand-text-muted)]">
                  {dict.order.realtimeConnected}
                </span>
              )}
            </div>

            <h1 className="text-xl sm:text-2xl font-extrabold">
              {order.status === 'completed'
                ? statusLabelMap.completed
                : dict.order.confirmationTitle}
            </h1>
            <p className="text-xs sm:text-sm text-[var(--brand-text-muted)]">
              {dict.order.confirmationSubtitle}
            </p>
          </div>

          <div className="rounded-2xl bg-[var(--brand-primary-soft)] px-4 py-2.5 text-center border border-[var(--brand-primary)]/20">
            <p className="text-[11px] font-semibold text-[var(--brand-text-muted)]">
              {dict.order.orderNumber}
            </p>
            <p className="text-lg font-extrabold font-mono-num text-[var(--brand-primary)]">
              #{order.orderNumber}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs">
          <div className="rounded-2xl bg-[var(--brand-surface-soft)] p-3">
            <p className="text-[var(--brand-text-muted)]">
              {dict.common.status}
            </p>
            <p className="mt-0.5 font-bold text-sm">
              {statusLabelMap[order.status]}
            </p>
          </div>
          <div className="rounded-2xl bg-[var(--brand-surface-soft)] p-3">
            <p className="text-[var(--brand-text-muted)]">
              {dict.order.paymentStatus}
            </p>
            <p className="mt-0.5 font-bold text-sm">
              {paymentLabelMap[order.paymentStatus]}
            </p>
          </div>
          <div className="rounded-2xl bg-[var(--brand-surface-soft)] p-3">
            <p className="text-[var(--brand-text-muted)]">
              {order.tableNumber
                ? dict.order.tableNumber
                : dict.checkout.orderType}
            </p>
            <p className="mt-0.5 font-bold text-sm font-mono-num flex items-center gap-1">
              <UtensilsCrossed className="h-3.5 w-3.5 text-[var(--brand-primary)]" />
              {order.tableNumber
                ? `#${order.tableNumber}`
                : dict.checkout.takeaway}
            </p>
          </div>
          <div className="rounded-2xl bg-[var(--brand-surface-soft)] p-3">
            <p className="text-[var(--brand-text-muted)]">
              {dict.order.estimatedTime}
            </p>
            <p className="mt-0.5 font-bold text-sm font-mono-num flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-[var(--brand-primary)]" />
              {order.estimatedMinutes ?? 18} {dict.common.minutes}
            </p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Timeline & Actions */}
        <div className="lg:col-span-7 space-y-5">
          <section className="rounded-3xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-bold">
                {tText(order.restaurantName, locale)} •{' '}
                {tText(order.branchName, locale)}
              </h2>
              <span className="text-xs text-[var(--brand-text-subtle)]">
                {formatDateTime(order.createdAt, locale)}
              </span>
            </div>

            <OrderStatusTimeline order={order} />

            {!isBackendConnected() && !isTerminal && (
              <div className="pt-2 border-t border-[var(--brand-border)] flex justify-end">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleSimulateNext}
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  {dict.order.simulateAdvanceHint}
                </Button>
              </div>
            )}
          </section>

          {/* Additional Customer Actions */}
          <section className="rounded-3xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-5 shadow-xs space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {order.tableId && (
                <>
                  <Button
                    variant="outline"
                    onClick={() => handleQuickService('request_assistance')}
                  >
                    <BellRing className="h-4 w-4 text-[var(--brand-primary)]" />
                    {dict.order.requestAssistance}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => handleQuickService('request_bill')}
                  >
                    <Receipt className="h-4 w-4 text-[var(--brand-primary)]" />
                    {dict.order.requestBill}
                  </Button>
                </>
              )}

              <a href={`tel:${restaurant.phone}`} className="block">
                <Button variant="secondary" fullWidth>
                  <Phone className="h-4 w-4" />
                  {dict.order.contactRestaurant}
                </Button>
              </a>

              {order.canReorder && (
                <Button
                  variant="primary"
                  isLoading={isReordering}
                  onClick={handleReorder}
                >
                  <RefreshCw className="h-4 w-4" />
                  {dict.order.reorder}
                </Button>
              )}
            </div>

            {order.status === 'completed' && (
              <div className="pt-2 border-t border-[var(--brand-border)]">
                {order.hasReview ? (
                  <p className="text-center text-sm font-semibold text-[var(--brand-success)] py-1">
                    {dict.order.reviewedAlready}
                  </p>
                ) : (
                  <Button
                    variant="outline"
                    fullWidth
                    onClick={() => setIsReviewOpen(true)}
                  >
                    <Star className="h-4 w-4 text-amber-500" />
                    {dict.order.rateOrder}
                  </Button>
                )}
              </div>
            )}
          </section>
        </div>

        {/* Order Items & Receipt Summary */}
        <aside className="lg:col-span-5 space-y-4 rounded-3xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-5 shadow-xs">
          <h2 className="text-base font-bold">{dict.order.orderItems}</h2>

          <div className="space-y-3">
            {order.items.map((item) => (
              <div key={item.id} className="flex items-start gap-3">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-[var(--brand-surface-soft)]">
                  <Image
                    src={item.productImage}
                    alt={tText(item.productName, locale)}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold truncate">
                    <span className="font-mono-num text-[var(--brand-primary)]">
                      {item.quantity}×
                    </span>{' '}
                    {tText(item.productName, locale)}
                  </p>
                  {item.variantName && (
                    <p className="text-xs text-[var(--brand-text-muted)]">
                      {tText(item.variantName, locale)}
                    </p>
                  )}
                  {item.addons.length > 0 && (
                    <p className="text-[11px] text-[var(--brand-text-muted)]">
                      +{' '}
                      {item.addons
                        .map((a) => tText(a.addonName, locale))
                        .join('، ')}
                    </p>
                  )}
                  {item.specialInstructions && (
                    <p className="text-[11px] text-[var(--brand-text-subtle)]">
                      {dict.cart.notesPrefix} {item.specialInstructions}
                    </p>
                  )}
                </div>
                <span className="text-sm font-bold font-mono-num shrink-0">
                  {formatCurrency(
                    item.totalPrice,
                    order.summary.currencySymbol,
                    locale
                  )}
                </span>
              </div>
            ))}
          </div>

          <CartSummary summary={order.summary} />

          <Link
            href={buildRestaurantUrl(restaurant.slug, 'menu', sessionQuery)}
            className="block"
          >
            <Button variant="outline" fullWidth>
              {dict.common.backToMenu}
            </Button>
          </Link>
        </aside>
      </div>

      <OrderReviewModal
        isOpen={isReviewOpen}
        onClose={() => setIsReviewOpen(false)}
        orderId={order.id}
        restaurantId={restaurant.id}
        onSubmitted={() => {
          queryClient.invalidateQueries({ queryKey: ['order', order.id] });
        }}
      />
    </div>
  );
}
