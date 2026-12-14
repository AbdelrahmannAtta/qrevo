'use client';

import * as React from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { AlertTriangle, ShoppingBag, Trash2 } from 'lucide-react';
import { cartService, productService } from '@/services';
import type { CartItem, Product, Restaurant } from '@/types';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useCartStore } from '@/store/useCartStore';
import { getDictionary, tText } from '@/lib/i18n';
import { buildRestaurantUrl } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { CartItemRow } from './CartItemRow';
import { CartSummary } from './CartSummary';
import { CouponInput } from './CouponInput';
import { ProductDetailsModal } from '@/components/product/ProductDetailsModal';

interface CartPageViewProps {
  restaurant: Restaurant;
  branchId: string;
  tableId?: string;
  sessionQuery: { branchId?: string; tableId?: string; token?: string };
}

export function CartPageView({
  restaurant,
  branchId,
  tableId,
  sessionQuery,
}: CartPageViewProps) {
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);

  const items = useCartStore((s) => s.items);
  const orderType = useCartStore((s) => s.orderType);
  const appliedCoupon = useCartStore((s) => s.appliedCoupon);
  const appliedReward = useCartStore((s) => s.appliedReward);
  const updateItemQuantity = useCartStore((s) => s.updateItemQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const clearCart = useCartStore((s) => s.clearCart);
  const replaceValidatedItems = useCartStore((s) => s.replaceValidatedItems);

  const [editingItem, setEditingItem] = React.useState<CartItem | null>(null);
  const [editingProduct, setEditingProduct] = React.useState<Product | null>(null);

  const { data: validation } = useQuery({
    queryKey: [
      'cart-page-validation',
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

  React.useEffect(() => {
    if (!validation) return;
    if (validation.issues.some((i) => i.type === 'price_changed')) {
      replaceValidatedItems(validation.validatedItems);
    }
  }, [validation, replaceValidatedItems]);

  const handleEdit = async (cartItem: CartItem) => {
    const product = await productService.getProductById(
      restaurant.id,
      cartItem.productId
    );
    if (product) {
      setEditingItem(cartItem);
      setEditingProduct(product);
    }
  };

  const menuUrl = buildRestaurantUrl(restaurant.slug, 'menu', sessionQuery);
  const checkoutUrl = buildRestaurantUrl(
    restaurant.slug,
    'checkout',
    sessionQuery
  );

  if (items.length === 0) {
    return (
      <EmptyState
        icon={<ShoppingBag className="h-8 w-8" />}
        title={dict.cart.emptyTitle}
        description={dict.cart.emptyDesc}
        action={
          <Link href={menuUrl}>
            <Button>{dict.cart.browseMenu}</Button>
          </Link>
        }
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold">
            {dict.cart.title}
          </h1>
          <p className="text-xs sm:text-sm text-[var(--brand-text-muted)]">
            {dict.cart.sessionNote}
          </p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={clearCart}
          className="text-[var(--brand-error)]"
        >
          <Trash2 className="h-4 w-4" />
          {dict.cart.clearCart}
        </Button>
      </div>

      {validation && validation.issues.length > 0 && (
        <div className="space-y-2 rounded-2xl border border-[var(--brand-warning)]/40 bg-[var(--brand-warning-soft)] p-4">
          {validation.issues.map((issue, idx) => (
            <div key={idx} className="flex items-start gap-2.5 text-sm">
              <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-[var(--brand-warning)]" />
              <span className="font-medium">
                {tText(issue.message, locale)}
              </span>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-3">
          {items.map((item) => (
            <CartItemRow
              key={item.id}
              item={item}
              restaurant={restaurant}
              onUpdateQty={updateItemQuantity}
              onRemove={removeItem}
              onEdit={handleEdit}
            />
          ))}
        </div>

        <aside className="lg:col-span-5 space-y-4 rounded-3xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-5 shadow-xs">
          <div className="space-y-2">
            <h2 className="text-sm font-bold">{dict.checkout.couponTitle}</h2>
            <CouponInput
              restaurantId={restaurant.id}
              subtotal={validation?.summary.subtotal ?? 0}
            />
          </div>

          {validation && <CartSummary summary={validation.summary} />}

          <Link
            href={checkoutUrl}
            onClick={(e) => {
              if (validation && !validation.isValid) e.preventDefault();
            }}
            className="block"
          >
            <Button
              size="lg"
              fullWidth
              disabled={Boolean(validation && !validation.isValid)}
            >
              {dict.cart.proceedToCheckout}
            </Button>
          </Link>
        </aside>
      </div>

      <ProductDetailsModal
        product={editingProduct}
        restaurant={restaurant}
        branchId={branchId}
        tableId={tableId}
        editingCartItem={editingItem}
        onClose={() => {
          setEditingProduct(null);
          setEditingItem(null);
        }}
      />
    </div>
  );
}
