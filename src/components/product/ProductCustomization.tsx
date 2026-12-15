'use client';

import * as React from 'react';
import Image from 'next/image';
import {
  AlertCircle,
  Check,
  Clock,
  Flame,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
} from 'lucide-react';
import type {
  CartItem,
  CartSelectedAddon,
  Product,
  Restaurant,
} from '@/types';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useCartStore } from '@/store/useCartStore';
import { useAuthStore } from '@/store/useAuthStore';
import { useToastStore } from '@/store/useToastStore';
import { getDictionary, tText } from '@/lib/i18n';
import { cn, formatCurrency } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

const EMPTY_FAVORITES: string[] = [];

interface ProductCustomizationProps {
  product: Product;
  restaurant: Restaurant;
  branchId: string;
  tableId?: string;
  editingCartItem?: CartItem | null;
  onSuccess?: () => void;
}

export function ProductCustomization({
  product,
  restaurant,
  branchId,
  tableId,
  editingCartItem,
  onSuccess,
}: ProductCustomizationProps) {
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);
  const pushToast = useToastStore((s) => s.pushToast);

  const addItem = useCartStore((s) => s.addItem);
  const updateCartItem = useCartStore((s) => s.updateCartItem);
  const favorites = useAuthStore(
    (s) => s.favoritesByRestaurant?.[restaurant.id] ?? EMPTY_FAVORITES
  );

  const toggleFavoriteLocal = useAuthStore(
    (s) => s.toggleFavoriteLocal
  );

  const isFav = favorites.includes(product.id);
  const isAvailable = product.availability === 'available';

  // Initial variant
  const defaultVariant = React.useMemo(() => {
    if (product.variants.length === 0) return null;
    if (editingCartItem?.variantId) {
      return (
        product.variants.find((v) => v.id === editingCartItem.variantId) ||
        product.variants[0]
      );
    }
    return (
      product.variants.find((v) => v.isDefault && v.isAvailable) ||
      product.variants.find((v) => v.isAvailable) ||
      product.variants[0]
    );
  }, [product.variants, editingCartItem]);

  const [selectedVariantId, setSelectedVariantId] = React.useState<string | null>(
    defaultVariant?.id ?? null
  );

  // Selected addons per groupId -> addonId[]
  const [selectedAddonsMap, setSelectedAddonsMap] = React.useState<
    Record<string, string[]>
  >(() => {
    const initial: Record<string, string[]> = {};
    if (editingCartItem) {
      for (const a of editingCartItem.addons) {
        if (!initial[a.groupId]) initial[a.groupId] = [];
        initial[a.groupId].push(a.addonId);
      }
      return initial;
    }
    // Pre-select first available option if single & required? Keep explicit or preselect default only if user chooses — wait: let's preselect nothing OR preselect if single-required with 1 free default? Leaving unselected or preselecting makes testing required validation super clear; let's NOT auto-select if >1 option so required validation works visibly, or let user pick!
    return initial;
  });

  const [specialInstructions, setSpecialInstructions] = React.useState(
    editingCartItem?.specialInstructions || ''
  );
  const [quantity, setQuantity] = React.useState(editingCartItem?.quantity || 1);
  const [validationError, setValidationError] = React.useState<string | null>(
    null
  );

  const selectedVariant = product.variants.find(
    (v) => v.id === selectedVariantId
  );

  const unitBasePrice = selectedVariant
    ? selectedVariant.price
    : product.discountPrice ?? product.basePrice;

  const selectedAddonsList: CartSelectedAddon[] = React.useMemo(() => {
    const list: CartSelectedAddon[] = [];
    for (const grp of product.addonGroups) {
      const pickedIds = selectedAddonsMap[grp.id] || [];
      for (const addonId of pickedIds) {
        const addon = grp.addons.find((a) => a.id === addonId);
        if (addon) {
          list.push({
            groupId: grp.id,
            groupName: grp.name,
            addonId: addon.id,
            addonName: addon.name,
            price: addon.price,
          });
        }
      }
    }
    return list;
  }, [product.addonGroups, selectedAddonsMap]);

  const addonsTotal = selectedAddonsList.reduce((acc, a) => acc + a.price, 0);
  const unitTotalPrice = Number((unitBasePrice + addonsTotal).toFixed(2));
  const grandTotal = Number((unitTotalPrice * quantity).toFixed(2));

  const missingRequiredGroups = React.useMemo(() => {
    return product.addonGroups.filter((grp) => {
      const count = (selectedAddonsMap[grp.id] || []).length;
      const minReq = grp.required ? Math.max(1, grp.minSelection) : grp.minSelection;
      return count < minReq;
    });
  }, [product.addonGroups, selectedAddonsMap]);

  const handleToggleAddon = (
    groupId: string,
    addonId: string,
    selectionType: 'single' | 'multiple',
    maxSelection: number
  ) => {
    setValidationError(null);
    setSelectedAddonsMap((prev) => {
      const current = prev[groupId] || [];
      if (selectionType === 'single') {
        if (current.includes(addonId)) {
          const grp = product.addonGroups.find((g) => g.id === groupId);
          if (grp && !grp.required) {
            return { ...prev, [groupId]: [] };
          }
          return prev;
        }
        return { ...prev, [groupId]: [addonId] };
      }

      if (current.includes(addonId)) {
        return {
          ...prev,
          [groupId]: current.filter((id) => id !== addonId),
        };
      }

      if (maxSelection > 0 && current.length >= maxSelection) {
        pushToast({
          type: 'warning',
          title: dict.product.maxSelectionReached,
        });
        return prev;
      }

      return { ...prev, [groupId]: [...current, addonId] };
    });
  };

  const handleSubmit = () => {
    if (!isAvailable) return;

    if (missingRequiredGroups.length > 0) {
      setValidationError(dict.product.completeRequiredOptions);
      pushToast({
        type: 'warning',
        title: dict.product.completeRequiredOptions,
      });
      return;
    }

    const payload: Omit<CartItem, 'id' | 'addedAt'> = {
      restaurantId: restaurant.id,
      productId: product.id,
      productName: product.name,
      productImage: product.imageUrl,
      variantId: selectedVariant?.id,
      variantName: selectedVariant?.name,
      unitBasePrice,
      addons: selectedAddonsList,
      unitTotalPrice,
      quantity,
      totalPrice: grandTotal,
      specialInstructions: specialInstructions.trim() || undefined,
    };

    if (editingCartItem) {
      updateCartItem(editingCartItem.id, payload);
      pushToast({
        type: 'success',
        title: dict.product.updateCart,
        description: tText(product.name, locale),
      });
      onSuccess?.();
      return;
    }

    const res = addItem(
      {
        restaurantId: restaurant.id,
        restaurantSlug: restaurant.slug,
        branchId,
        tableId,
      },
      payload
    );

    if (res === 'added') {
      pushToast({
        type: 'success',
        title: dict.product.addedSuccess,
        description: `${quantity}x ${tText(product.name, locale)}`,
      });
      onSuccess?.();
    }
  };

  return (
    <div className="min-w-0 space-y-6">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[var(--brand-surface-soft)]">
        <Image
          src={product.imageUrl}
          alt={tText(product.name, locale)}
          fill
          sizes="(max-width: 768px) 100vw, 680px"
          className="object-cover"
        />
        <button
          type="button"
          onClick={() => {
            const added = toggleFavoriteLocal(restaurant.id, product.id);
            pushToast({
              type: 'info',
              title: added
                ? dict.account.addToFavorites
                : dict.account.removeFromFavorites,
            });
          }}
          aria-label={
            isFav ? dict.account.removeFromFavorites : dict.account.addToFavorites
          }
          className="absolute top-3 end-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 shadow-md cursor-pointer"
        >
          <Heart
            className={cn(
              'h-5 w-5',
              isFav ? 'fill-red-500 text-red-500' : 'text-[#1B1612]'
            )}
          />
        </button>
      </div>

      <div className="space-y-2.5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <h2 className="min-w-0 flex-1 break-words text-xl font-extrabold text-[var(--brand-text)] sm:text-2xl">
            {tText(product.name, locale)}
          </h2>
          <div className="shrink-0 text-end">
            <span className="text-lg sm:text-xl font-extrabold font-mono-num text-[var(--brand-primary)]">
              {formatCurrency(unitBasePrice, restaurant.currencySymbol, locale)}
            </span>
          </div>
        </div>

        <p className="break-words text-sm leading-relaxed text-[var(--brand-text-muted)]">
          {tText(product.fullDescription, locale)}
        </p>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          {product.calories && (
            <Badge tone="neutral">
              <Flame className="h-3.5 w-3.5 text-[var(--brand-accent)]" />
              <span className="font-mono-num">{product.calories}</span>{' '}
              {dict.common.calories}
            </Badge>
          )}
          {product.prepTimeMinutes && (
            <Badge tone="neutral">
              <Clock className="h-3.5 w-3.5" />
              {dict.product.prepTime}:{' '}
              <span className="font-mono-num">{product.prepTimeMinutes}</span>{' '}
              {dict.common.minutes}
            </Badge>
          )}
        </div>
      </div>

      {(product.ingredients.length > 0 || product.allergens.length > 0) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-2xl bg-[var(--brand-surface-soft)] p-4 border border-[var(--brand-border)]">
          {product.ingredients.length > 0 && (
            <div>
              <p className="text-xs font-bold text-[var(--brand-text)] mb-1.5">
                {dict.product.ingredients}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {product.ingredients.map((ing, i) => (
                  <span
                    key={i}
                    className="rounded-lg bg-[var(--brand-surface)] px-2 py-0.5 text-xs text-[var(--brand-text-muted)] border border-[var(--brand-border)]"
                  >
                    {tText(ing, locale)}
                  </span>
                ))}
              </div>
            </div>
          )}

          {product.allergens.length > 0 && (
            <div>
              <p className="text-xs font-bold text-[var(--brand-text)] mb-1.5">
                {dict.product.allergens}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {product.allergens.map((alg) => (
                  <Badge key={alg.id} tone="warning">
                    {tText(alg.name, locale)}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Variants */}
      {product.variants.length > 0 && (
        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h3 className="text-sm sm:text-base font-bold">
              {dict.product.variants}
            </h3>
            <Badge tone="primary">{dict.common.required}</Badge>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {product.variants.map((variant) => {
              const selected = selectedVariantId === variant.id;
              return (
                <button
                  key={variant.id}
                  type="button"
                  disabled={!variant.isAvailable}
                  onClick={() => setSelectedVariantId(variant.id)}
                  className={cn(
                    'flex min-w-0 items-center justify-between gap-2 rounded-xl border p-3.5 text-start transition-all cursor-pointer min-h-12',
                    selected
                      ? 'border-[var(--brand-primary)] bg-[var(--brand-primary-soft)] shadow-xs'
                      : 'border-[var(--brand-border)] bg-[var(--brand-surface)] hover:bg-[var(--brand-surface-soft)]',
                    !variant.isAvailable && 'opacity-50 cursor-not-allowed'
                  )}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={cn(
                        'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border',
                        selected
                          ? 'border-[var(--brand-primary)] bg-[var(--brand-primary)] text-white'
                          : 'border-[var(--brand-border-strong)]'
                      )}
                    >
                      {selected && <Check className="h-3 w-3" />}
                    </span>
                    <span className="min-w-0 break-words text-sm font-semibold">
                      {tText(variant.name, locale)}
                    </span>
                  </div>
                  <span className="shrink-0 text-sm font-bold font-mono-num">
                    {formatCurrency(
                      variant.price,
                      restaurant.currencySymbol,
                      locale
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Add-on Groups */}
      {product.addonGroups.map((group) => {
        const picked = selectedAddonsMap[group.id] || [];
        const isMissing = missingRequiredGroups.some((g) => g.id === group.id);
        return (
          <section
            key={group.id}
            className={cn(
              'space-y-2.5 rounded-2xl border p-4',
              isMissing && validationError
                ? 'border-[var(--brand-error)] bg-[var(--brand-error-soft)]/40'
                : 'border-[var(--brand-border)] bg-[var(--brand-surface)]'
            )}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm sm:text-base font-bold">
                  {tText(group.name, locale)}
                </h3>
                <p className="text-xs text-[var(--brand-text-muted)]">
                  {group.selectionType === 'single'
                    ? dict.product.chooseOne
                    : `${dict.product.chooseBetween} ${group.minSelection} ${dict.product.upTo} ${group.maxSelection}`}
                </p>
              </div>
              <Badge tone={group.required ? 'primary' : 'neutral'}>
                {group.required ? dict.common.required : dict.common.optional}
              </Badge>
            </div>

            <div className="space-y-2 pt-1">
              {group.addons.map((addon) => {
                const isSelected = picked.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    disabled={!addon.isAvailable}
                    onClick={() =>
                      handleToggleAddon(
                        group.id,
                        addon.id,
                        group.selectionType,
                        group.maxSelection
                      )
                    }
                    className={cn(
                      'flex w-full min-w-0 items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-start transition-colors cursor-pointer min-h-11',
                      isSelected
                        ? 'border-[var(--brand-primary)] bg-[var(--brand-primary-soft)]'
                        : 'border-[var(--brand-border)] hover:bg-[var(--brand-surface-soft)]',
                      !addon.isAvailable && 'opacity-50 cursor-not-allowed'
                    )}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        className={cn(
                          'flex h-5 w-5 shrink-0 items-center justify-center border transition-colors',
                          group.selectionType === 'single'
                            ? 'rounded-full'
                            : 'rounded-md',
                          isSelected
                            ? 'border-[var(--brand-primary)] bg-[var(--brand-primary)] text-white'
                            : 'border-[var(--brand-border-strong)] bg-[var(--brand-surface)]'
                        )}
                      >
                        {isSelected && <Check className="h-3 w-3" />}
                      </span>
                      <span className="min-w-0 break-words text-sm font-medium">
                        {tText(addon.name, locale)}
                      </span>
                    </div>
                    <span className="shrink-0 text-xs font-semibold font-mono-num text-[var(--brand-text-muted)] sm:text-sm">
                      {addon.price > 0
                        ? `+${formatCurrency(
                          addon.price,
                          restaurant.currencySymbol,
                          locale
                        )}`
                        : dict.common.free}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}

      {/* Special Instructions */}
      <div className="space-y-1.5">
        <label
          htmlFor={`notes-${product.id}`}
          className="block text-sm font-bold text-[var(--brand-text)]"
        >
          {dict.product.specialInstructions}
        </label>
        <textarea
          id={`notes-${product.id}`}
          rows={2}
          maxLength={240}
          value={specialInstructions}
          onChange={(e) => setSpecialInstructions(e.target.value)}
          placeholder={dict.product.specialInstructionsPlaceholder}
          className="w-full rounded-xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-3 text-sm text-[var(--brand-text)] placeholder:text-[var(--brand-text-subtle)] focus:border-[var(--brand-primary)] focus:outline-none"
        />
      </div>

      {validationError && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-xl bg-[var(--brand-error-soft)] px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[var(--brand-error)]"
        >
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{validationError}</span>
        </div>
      )}

      {/* Quantity & Add to Cart Action Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2 border-t border-[var(--brand-border)]">
        <div className="flex items-center justify-between sm:justify-center gap-3 rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-surface-soft)] px-3 py-1.5">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--brand-surface)] text-[var(--brand-text)] shadow-xs cursor-pointer"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="min-w-8 text-center text-base font-extrabold font-mono-num">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.min(20, q + 1))}
            aria-label="Increase quantity"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--brand-surface)] text-[var(--brand-text)] shadow-xs cursor-pointer"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        <Button
          size="lg"
          fullWidth
          disabled={!isAvailable}
          onClick={handleSubmit}
          className="h-auto flex-wrap whitespace-normal px-3 text-center"
        >
          <ShoppingBag className="h-4 w-4" />
          <span>
            {editingCartItem ? dict.product.updateCart : dict.product.addToCart}
          </span>
          <span className="font-mono-num">
            • {formatCurrency(grandTotal, restaurant.currencySymbol, locale)}
          </span>
        </Button>
      </div>
    </div>
  );
}
