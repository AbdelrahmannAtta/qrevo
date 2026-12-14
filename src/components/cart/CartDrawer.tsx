'use client';

import * as React from 'react';
import Link from 'next/link';
import { AlertTriangle, ShoppingBag, Trash2 } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { cartService, productService } from '@/services';
import type { CartItem, Product, Restaurant } from '@/types';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useCartStore } from '@/store/useCartStore';
import { getDictionary, tText } from '@/lib/i18n';
import { buildRestaurantUrl } from '@/lib/utils';
import { Drawer } from '@/components/ui/Drawer';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { CartItemRow } from './CartItemRow';
import { CartSummary } from './CartSummary';
import { ProductDetailsModal } from '@/components/product/ProductDetailsModal';

interface CartDrawerProps {
  restaurant: Restaurant;
  branchId: string;
  tableId?: string;
  sessionQuery: { branchId?: string; tableId?: string; token?: string };
}

export function CartDrawer({
  restaurant,
  branchId,
  tableId,
  sessionQuery,
}: CartDrawerProps) {
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);

  const isDrawerOpen = useCartStore((s) => s.isDrawerOpen);
  const closeDrawer = useCartStore((s) => s.closeDrawer);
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
      'cart-validation',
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
    enabled: isDrawerOpen && items.length > 0,
  });

  React.useEffect(() => {
    if (!validation) return;
    const hasPriceChange = validation.issues.some((i) => i.type === 'price_changed');
    if (hasPriceChange) {
      replaceValidatedItems(validation.validatedItems);
    }
  }, [validation, replaceValidatedItems]);

  const handleStartEdit = async (cartItem: CartItem) => {
    const product = await productService.getProductById(
      restaurant.id,
      cartItem.productId
    );
    if (product) {
      setEditingItem(cartItem);
      setEditingProduct(product);
    }
  };

  const checkoutUrl = buildRestaurantUrl(
    restaurant.slug,
    'checkout',
    sessionQuery
  );
  const cartPageUrl = buildRestaurantUrl(restaurant.slug, 'cart', sessionQuery);

  return (
    <>
      <Drawer
        isOpen={isDrawerOpen}
        onClose={closeDrawer}
        title={dict.cart.title}
        subtitle={
          items.length > 0
            ? `${items.reduce((acc, i) => acc + i.quantity, 0)} ${dict.common.itemsCount}`
            : undefined
        }
        closeAriaLabel={dict.common.close}
        footer={
          items.length > 0 ? (
            <div className="space-y-3">
              {validation && <CartSummary summary={validation.summary} />}
              <div className="flex gap-2">
                <Link
                  href={cartPageUrl}
                  onClick={closeDrawer}
                  className="flex-1"
                >
                  <Button variant="outline" fullWidth>
                    {dict.cart.reviewCart}
                  </Button>
                </Link>
                <Link
                  href={checkoutUrl}
                  onClick={(e) => {
                    if (validation && !validation.isValid) {
                      e.preventDefault();
                      return;
                    }
                    closeDrawer();
                  }}
                  className="flex-[1.5]"
                >
                  <Button
                    fullWidth
                    disabled={Boolean(validation && !validation.isValid)}
                  >
                    {dict.cart.proceedToCheckout}
                  </Button>
                </Link>
              </div>
            </div>
          ) : undefined
        }
      >
        {items.length === 0 ? (
          <EmptyState
            icon={<ShoppingBag className="h-7 w-7" />}
            title={dict.cart.emptyTitle}
            description={dict.cart.emptyDesc}
            action={
              <Button onClick={closeDrawer}>{dict.cart.browseMenu}</Button>
            }
          />
        ) : (
          <div className="space-y-3">
            {validation && validation.issues.length > 0 && (
              <div className="space-y-2 rounded-2xl border border-[var(--brand-warning)]/40 bg-[var(--brand-warning-soft)] p-3 text-xs">
                {validation.issues.map((issue, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-[var(--brand-warning)]">
                    <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                    <span className="font-medium text-[var(--brand-text)]">
                      {tText(issue.message, locale)}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="flex items-center justify-between text-xs text-[var(--brand-text-muted)]">
              <span>{dict.cart.sessionNote}</span>
              <button
                type="button"
                onClick={clearCart}
                className="inline-flex items-center gap-1 font-semibold text-[var(--brand-error)] hover:underline cursor-pointer shrink-0"
              >
                <Trash2 className="h-3.5 w-3.5" />
                {dict.cart.clearCart}
              </button>
            </div>

            <div className="space-y-2.5">
              {items.map((item) => (
                <CartItemRow
                  key={item.id}
                  item={item}
                  restaurant={restaurant}
                  onUpdateQty={updateItemQuantity}
                  onRemove={removeItem}
                  onEdit={handleStartEdit}
                />
              ))}
            </div>
          </div>
        )}
      </Drawer>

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
    </>
  );
}
