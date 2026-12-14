'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
  AlertCircle,
  Banknote,
  CheckCircle2,
  CreditCard,
  Gift,
  Lock,
  ShoppingBag,
  Smartphone,
  Store,
  Truck,
  Utensils,
} from 'lucide-react';
import { cartService, orderService, rewardService } from '@/services';
import type {
  Branch,
  OrderType,
  PaymentMethod,
  Restaurant,
  Table,
} from '@/types';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useCartStore } from '@/store/useCartStore';
import { useAuthStore } from '@/store/useAuthStore';
import { useToastStore } from '@/store/useToastStore';
import { getDictionary, tText } from '@/lib/i18n';
import {
  buildRestaurantUrl,
  cn,
  formatCurrency,
  generateIdempotencyKey,
} from '@/lib/utils';
import { isBackendConnected } from '@/config/env';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';
import { CouponInput } from '@/components/cart/CouponInput';
import { CartSummary } from '@/components/cart/CartSummary';

interface CheckoutFormProps {
  restaurant: Restaurant;
  branch: Branch;
  table: Table | null;
  qrToken?: string;
  sessionId?: string;
  sessionQuery: { branchId?: string; tableId?: string; token?: string };
}

export function CheckoutForm({
  restaurant,
  branch,
  table,
  qrToken,
  sessionId,
  sessionQuery,
}: CheckoutFormProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);
  const pushToast = useToastStore((s) => s.pushToast);

  const authSession = useAuthStore((s) => s.session);
  const items = useCartStore((s) => s.items);
  const orderType = useCartStore((s) => s.orderType);
  const setOrderType = useCartStore((s) => s.setOrderType);
  const appliedCoupon = useCartStore((s) => s.appliedCoupon);
  const appliedReward = useCartStore((s) => s.appliedReward);
  const setAppliedReward = useCartStore((s) => s.setAppliedReward);
  const clearCart = useCartStore((s) => s.clearCart);

  const [paymentMethod, setPaymentMethod] = React.useState<PaymentMethod>(
    restaurant.supportedPaymentMethods[0] || 'cash'
  );
  const [idempotencyKey, setIdempotencyKey] = React.useState(() =>
    generateIdempotencyKey()
  );
  const [submitError, setSubmitError] = React.useState<string | null>(null);
  const [simulateFailure, setSimulateFailure] = React.useState(false);

  // Ensure chosen orderType is supported by restaurant
  React.useEffect(() => {
    if (!restaurant.supportedOrderTypes.includes(orderType)) {
      setOrderType(restaurant.supportedOrderTypes[0] || 'takeaway');
    }
  }, [restaurant.supportedOrderTypes, orderType, setOrderType]);

  const checkoutSchema = React.useMemo(
    () =>
      z
        .object({
          customerName: z
            .string()
            .trim()
            .min(2, dict.checkout.validationNameRequired),
          customerPhone: z
            .string()
            .trim()
            .regex(/^[0-9+\s-]{8,16}$/, dict.checkout.validationPhoneInvalid),
          customerEmail: z
            .string()
            .trim()
            .email(dict.checkout.validationEmailInvalid)
            .optional()
            .or(z.literal('')),
          deliveryAddress: z.string().trim().optional(),
          notes: z.string().trim().max(300).optional(),
        })
        .superRefine((vals, ctx) => {
          if (
            orderType === 'delivery' &&
            (!vals.deliveryAddress || vals.deliveryAddress.length < 6)
          ) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              path: ['deliveryAddress'],
              message: dict.checkout.validationAddressRequired,
            });
          }
        }),
    [dict, orderType]
  );

  type CheckoutValues = z.infer<typeof checkoutSchema>;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      customerName: authSession?.customer.fullName || '',
      customerPhone: authSession?.customer.phone || '',
      customerEmail: authSession?.customer.email || '',
      deliveryAddress: '',
      notes: '',
    },
  });

  const { data: validation } = useQuery({
    queryKey: [
      'checkout-cart-validation',
      restaurant.id,
      orderType,
      items.map((i) => `${i.id}:${i.quantity}:${i.unitTotalPrice}`).join(','),
      appliedCoupon?.code || '',
      appliedReward?.rewardId || '',
    ],
    queryFn: () =>
      cartService.validateAndPriceCart({
        restaurantId: restaurant.id,
        orderType,
        items,
        appliedCoupon,
        appliedReward,
      }),
    enabled: items.length > 0,
  });

  const { data: rewards = [] } = useQuery({
    queryKey: ['checkout-rewards', restaurant.id],
    queryFn: () => rewardService.getRewards(restaurant.id),
    enabled: restaurant.loyaltyEnabled,
  });

  const eligibleRewards = React.useMemo(
    () => rewards.filter((r) => r.status === 'available' && (r.discountAmount ?? 0) > 0),
    [rewards]
  );

  const onSubmit = async (values: CheckoutValues) => {
    if (!validation || !validation.isValid || items.length === 0) return;
    setSubmitError(null);

    try {
      const order = await orderService.placeOrder(
        {
          restaurantId: restaurant.id,
          branchId: branch.id,
          tableId: orderType === 'dine_in' ? table?.id : undefined,
          qrToken,
          sessionId,
          orderType,
          paymentMethod,
          customerName: values.customerName,
          customerPhone: values.customerPhone,
          customerEmail: values.customerEmail || undefined,
          deliveryAddress:
            orderType === 'delivery' ? values.deliveryAddress : undefined,
          items: items.map((i) => ({
            id: i.id,
            productId: i.productId,
            variantId: i.variantId,
            addons: i.addons,
            quantity: i.quantity,
            specialInstructions: i.specialInstructions,
          })),
          couponCode: appliedCoupon?.code,
          rewardId: appliedReward?.rewardId,
          idempotencyKey,
          notes: values.notes || undefined,
        },
        { simulateFailure }
      );

      clearCart();
      setIdempotencyKey(generateIdempotencyKey());
      queryClient.invalidateQueries({ queryKey: ['orders-history'] });
      queryClient.invalidateQueries({ queryKey: ['restaurant-notifications'] });

      pushToast({
        type: 'success',
        title: dict.order.confirmationTitle,
        description: `#${order.orderNumber}`,
      });

      router.replace(
        buildRestaurantUrl(restaurant.slug, `order/${order.id}`, sessionQuery)
      );
    } catch {
      setSubmitError(dict.checkout.submissionFailedDesc);
      pushToast({
        type: 'error',
        title: dict.checkout.submissionFailedTitle,
        description: dict.checkout.submissionFailedDesc,
      });
    }
  };

  if (items.length === 0) {
    return (
      <EmptyState
        icon={<ShoppingBag className="h-8 w-8" />}
        title={dict.cart.emptyTitle}
        description={dict.cart.emptyDesc}
        action={
          <Link href={buildRestaurantUrl(restaurant.slug, 'menu', sessionQuery)}>
            <Button>{dict.cart.browseMenu}</Button>
          </Link>
        }
      />
    );
  }

  const allOrderTypeOptions: Array<{
    type: OrderType;
    label: string;
    icon: React.ReactNode;
  }> = [
    {
      type: 'dine_in',
      label: dict.checkout.dineIn,
      icon: <Utensils className="h-4 w-4" />,
    },
    {
      type: 'takeaway',
      label: dict.checkout.takeaway,
      icon: <Store className="h-4 w-4" />,
    },
    {
      type: 'delivery',
      label: dict.checkout.delivery,
      icon: <Truck className="h-4 w-4" />,
    },
  ];
  const orderTypeOptions = allOrderTypeOptions.filter((o) =>
    restaurant.supportedOrderTypes.includes(o.type)
  );

  const allPaymentOptions: Array<{
    method: PaymentMethod;
    title: string;
    desc: string;
    icon: React.ReactNode;
  }> = [
    {
      method: 'cash',
      title: dict.checkout.cash,
      desc: dict.checkout.cashDesc,
      icon: <Banknote className="h-5 w-5" />,
    },
    {
      method: 'card_at_counter',
      title: dict.checkout.cardAtCounter,
      desc: dict.checkout.cardAtCounterDesc,
      icon: <CreditCard className="h-5 w-5" />,
    },
    {
      method: 'online_payment',
      title: dict.checkout.onlinePayment,
      desc: dict.checkout.onlinePaymentDesc,
      icon: <Smartphone className="h-5 w-5" />,
    },
  ];
  const paymentOptions = allPaymentOptions.filter((p) =>
    restaurant.supportedPaymentMethods.includes(p.method)
  );

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
      noValidate
    >
      <div className="lg:col-span-7 space-y-5">
        <h1 className="text-xl sm:text-2xl font-extrabold">
          {dict.checkout.title}
        </h1>

        {/* 1. Order Type */}
        <section className="rounded-3xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-5 space-y-3 shadow-xs">
          <h2 className="text-base font-bold">{dict.checkout.orderType}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {orderTypeOptions.map((opt) => {
              const active = orderType === opt.type;
              return (
                <button
                  key={opt.type}
                  type="button"
                  onClick={() => setOrderType(opt.type)}
                  className={cn(
                    'flex items-center justify-center gap-2 rounded-2xl border p-3.5 text-sm font-semibold transition-all cursor-pointer min-h-12',
                    active
                      ? 'border-[var(--brand-primary)] bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] shadow-xs'
                      : 'border-[var(--brand-border)] bg-[var(--brand-surface)] text-[var(--brand-text)] hover:bg-[var(--brand-surface-soft)]'
                  )}
                >
                  {opt.icon}
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
          {orderType === 'dine_in' && (
            <p className="text-xs text-[var(--brand-text-muted)]">
              {dict.checkout.dineInTableLinked}:{' '}
              <strong className="text-[var(--brand-text)]">
                {tText(branch.name, locale)}
                {table ? ` • ${dict.header.tableLabel} #${table.number}` : ''}
              </strong>
            </p>
          )}
        </section>

        {/* 2. Customer Info */}
        <section className="rounded-3xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-5 space-y-4 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-bold">{dict.checkout.customerInfo}</h2>
            {authSession?.isAuthenticated ? (
              <Badge tone="success">{dict.common.verified}</Badge>
            ) : (
              <Badge tone="neutral">{dict.checkout.guestBadge}</Badge>
            )}
          </div>

          {!authSession?.isAuthenticated && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[var(--brand-surface-soft)] px-3.5 py-2.5 text-xs">
              <span className="text-[var(--brand-text-muted)]">
                {dict.checkout.signInPrompt}
              </span>
              <Link
                href={buildRestaurantUrl(restaurant.slug, 'profile', sessionQuery)}
                className="font-bold text-[var(--brand-primary)] hover:underline"
              >
                {dict.header.account}
              </Link>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label={dict.checkout.fullName}
              placeholder={dict.checkout.fullNamePlaceholder}
              error={errors.customerName?.message}
              {...register('customerName')}
            />
            <Input
              label={dict.checkout.phoneNumber}
              placeholder={dict.checkout.phonePlaceholder}
              dir="ltr"
              type="tel"
              error={errors.customerPhone?.message}
              {...register('customerPhone')}
            />
          </div>

          <Input
            label={dict.checkout.emailOptional}
            placeholder={dict.checkout.emailPlaceholder}
            dir="ltr"
            type="email"
            error={errors.customerEmail?.message}
            {...register('customerEmail')}
          />

          {orderType === 'delivery' && (
            <Input
              label={dict.checkout.deliveryAddress}
              placeholder={dict.checkout.deliveryAddressPlaceholder}
              error={errors.deliveryAddress?.message}
              {...register('deliveryAddress')}
            />
          )}

          <div className="space-y-1.5">
            <label
              htmlFor="order-notes"
              className="block text-sm font-medium text-[var(--brand-text)]"
            >
              {dict.checkout.orderNotes}
            </label>
            <textarea
              id="order-notes"
              rows={2}
              placeholder={dict.checkout.orderNotesPlaceholder}
              className="w-full rounded-xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-3 text-sm focus:border-[var(--brand-primary)] focus:outline-none"
              {...register('notes')}
            />
          </div>
        </section>

        {/* 3. Payment Methods */}
        <section className="rounded-3xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-5 space-y-3 shadow-xs">
          <h2 className="text-base font-bold">{dict.checkout.paymentMethod}</h2>
          <div className="space-y-2.5">
            {paymentOptions.map((opt) => {
              const selected = paymentMethod === opt.method;
              return (
                <button
                  key={opt.method}
                  type="button"
                  onClick={() => setPaymentMethod(opt.method)}
                  className={cn(
                    'flex w-full items-start gap-3 rounded-2xl border p-4 text-start transition-all cursor-pointer',
                    selected
                      ? 'border-[var(--brand-primary)] bg-[var(--brand-primary-soft)] shadow-xs'
                      : 'border-[var(--brand-border)] hover:bg-[var(--brand-surface-soft)]'
                  )}
                >
                  <div
                    className={cn(
                      'mt-0.5 rounded-xl p-2',
                      selected
                        ? 'bg-[var(--brand-primary)] text-white'
                        : 'bg-[var(--brand-surface-soft)] text-[var(--brand-text-muted)]'
                    )}
                  >
                    {opt.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold">{opt.title}</p>
                    <p className="text-xs text-[var(--brand-text-muted)]">
                      {opt.desc}
                    </p>
                  </div>
                  {selected && (
                    <CheckCircle2 className="h-5 w-5 text-[var(--brand-primary)] shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
          {paymentMethod === 'online_payment' && (
            <div className="flex items-start gap-2 rounded-xl bg-[var(--brand-surface-soft)] p-3 text-xs text-[var(--brand-text-muted)]">
              <Lock className="h-4 w-4 shrink-0 text-[var(--brand-primary)] mt-0.5" />
              <span>{dict.checkout.onlinePaymentNotice}</span>
            </div>
          )}
        </section>
      </div>

      {/* Summary & Discounts Sidebar */}
      <aside className="lg:col-span-5 space-y-4 rounded-3xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-5 shadow-xs lg:sticky lg:top-24">
        <h2 className="text-base font-bold">{dict.checkout.orderSummary}</h2>

        <div className="max-h-56 overflow-y-auto space-y-2 pe-1">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-start justify-between gap-2 text-xs sm:text-sm py-1.5 border-b border-[var(--brand-border)] last:border-none"
            >
              <div className="min-w-0">
                <p className="font-semibold truncate">
                  <span className="font-mono-num text-[var(--brand-primary)]">
                    {item.quantity}×
                  </span>{' '}
                  {tText(item.productName, locale)}
                </p>
                {item.variantName && (
                  <p className="text-[11px] text-[var(--brand-text-muted)]">
                    {tText(item.variantName, locale)}
                  </p>
                )}
              </div>
              <span className="font-mono-num font-bold shrink-0">
                {formatCurrency(item.totalPrice, restaurant.currencySymbol, locale)}
              </span>
            </div>
          ))}
        </div>

        {/* Coupon */}
        <div className="space-y-2 pt-1">
          <p className="text-xs font-bold text-[var(--brand-text)]">
            {dict.checkout.couponTitle}
          </p>
          <CouponInput
            restaurantId={restaurant.id}
            subtotal={validation?.summary.subtotal ?? 0}
          />
        </div>

        {/* Loyalty Reward Picker */}
        {restaurant.loyaltyEnabled && (
          <div className="space-y-2 pt-1">
            <p className="text-xs font-bold text-[var(--brand-text)] flex items-center gap-1.5">
              <Gift className="h-4 w-4 text-[var(--brand-accent)]" />
              {dict.checkout.loyaltyRewardTitle}
            </p>
            {appliedReward ? (
              <div className="flex items-center justify-between rounded-xl border border-[var(--brand-accent)]/40 bg-[var(--brand-warning-soft)] px-3.5 py-2.5 text-xs">
                <span className="font-bold">
                  {tText(appliedReward.rewardName, locale)} (-
                  {formatCurrency(
                    appliedReward.discountAmount,
                    restaurant.currencySymbol,
                    locale
                  )}
                  )
                </span>
                <button
                  type="button"
                  onClick={() => setAppliedReward(null)}
                  className="font-bold text-[var(--brand-error)] cursor-pointer"
                >
                  {dict.common.remove}
                </button>
              </div>
            ) : eligibleRewards.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {eligibleRewards.map((rew) => (
                  <button
                    key={rew.id}
                    type="button"
                    onClick={() =>
                      setAppliedReward({
                        rewardId: rew.id,
                        rewardName: rew.name,
                        discountAmount: rew.discountAmount ?? 0,
                        freeProductId: rew.freeProductId,
                        description: rew.description,
                      })
                    }
                    className="rounded-xl border border-[var(--brand-border)] bg-[var(--brand-surface-soft)] px-3 py-1.5 text-xs font-semibold hover:border-[var(--brand-primary)] cursor-pointer"
                  >
                    {tText(rew.name, locale)} (-
                    {formatCurrency(
                      rew.discountAmount ?? 0,
                      restaurant.currencySymbol,
                      locale
                    )}
                    )
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-xs text-[var(--brand-text-subtle)]">
                {dict.checkout.noEligibleRewards}
              </p>
            )}
          </div>
        )}

        {validation && <CartSummary summary={validation.summary} />}

        {!isBackendConnected() && (
          <label className="flex items-center gap-2 text-xs text-[var(--brand-text-muted)] cursor-pointer select-none">
            <input
              type="checkbox"
              checked={simulateFailure}
              onChange={(e) => setSimulateFailure(e.target.checked)}
              className="rounded border-[var(--brand-border)]"
            />
            <span>
              {locale === 'ar'
                ? 'محاكاة فشل الاتصال عند الإرسال (لاختبار استعادة الطلب)'
                : 'Simulate network failure (QA retry test)'}
            </span>
          </label>
        )}

        {submitError && (
          <div
            role="alert"
            className="rounded-2xl border border-[var(--brand-error)]/40 bg-[var(--brand-error-soft)] p-3.5 text-xs space-y-1"
          >
            <p className="font-bold text-[var(--brand-error)] flex items-center gap-1.5">
              <AlertCircle className="h-4 w-4" />
              {dict.checkout.submissionFailedTitle}
            </p>
            <p className="text-[var(--brand-text)]">{submitError}</p>
          </div>
        )}

        <Button
          type="submit"
          size="lg"
          fullWidth
          isLoading={isSubmitting}
          disabled={Boolean(validation && !validation.isValid) || isSubmitting}
        >
          {isSubmitting
            ? dict.checkout.placingOrder
            : submitError
              ? dict.checkout.retryOrder
              : dict.checkout.placeOrder}
        </Button>

        {!isBackendConnected() && (
          <p className="text-[11px] text-center text-[var(--brand-text-subtle)]">
            {dict.checkout.mockOrderNotice}
          </p>
        )}
      </aside>
    </form>
  );
}
