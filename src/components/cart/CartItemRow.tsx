'use client';

import Image from 'next/image';
import { Minus, Pencil, Plus, Trash2 } from 'lucide-react';
import type { CartItem, Restaurant } from '@/types';
import { useLanguageStore } from '@/store/useLanguageStore';
import { getDictionary, tText } from '@/lib/i18n';
import { formatCurrency } from '@/lib/utils';

interface CartItemRowProps {
  item: CartItem;
  restaurant: Restaurant;
  onUpdateQty: (itemId: string, qty: number) => void;
  onRemove: (itemId: string) => void;
  onEdit?: (item: CartItem) => void;
}

export function CartItemRow({
  item,
  restaurant,
  onUpdateQty,
  onRemove,
  onEdit,
}: CartItemRowProps) {
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);

  return (
    <div className="flex gap-3 rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-3">
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[var(--brand-surface-soft)]">
        <Image
          src={item.productImage}
          alt={tText(item.productName, locale)}
          fill
          sizes="80px"
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between min-w-0 gap-1.5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h4 className="text-sm font-bold text-[var(--brand-text)] truncate">
              {tText(item.productName, locale)}
            </h4>
            {item.variantName && (
              <p className="text-xs text-[var(--brand-text-muted)]">
                {tText(item.variantName, locale)}
              </p>
            )}
            {item.addons.length > 0 && (
              <p className="text-xs text-[var(--brand-text-muted)] line-clamp-2">
                + {item.addons.map((a) => tText(a.addonName, locale)).join('، ')}
              </p>
            )}
            {item.specialInstructions && (
              <p className="mt-1 rounded-lg bg-[var(--brand-surface-soft)] px-2 py-0.5 text-[11px] text-[var(--brand-text-muted)]">
                {dict.cart.notesPrefix} {item.specialInstructions}
              </p>
            )}
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {onEdit && (
              <button
                type="button"
                onClick={() => onEdit(item)}
                aria-label={dict.cart.editItem}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--brand-text-muted)] hover:bg-[var(--brand-surface-soft)] hover:text-[var(--brand-text)] cursor-pointer"
              >
                <Pencil className="h-3.5 w-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={() => onRemove(item.id)}
              aria-label={dict.cart.removeItem}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--brand-text-muted)] hover:bg-[var(--brand-error-soft)] hover:text-[var(--brand-error)] cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-1.5 rounded-xl border border-[var(--brand-border)] bg-[var(--brand-surface-soft)] p-0.5">
            <button
              type="button"
              onClick={() => onUpdateQty(item.id, item.quantity - 1)}
              aria-label="Decrease quantity"
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--brand-surface)] text-[var(--brand-text)] cursor-pointer"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="min-w-6 text-center text-xs font-bold font-mono-num">
              {item.quantity}
            </span>
            <button
              type="button"
              onClick={() => onUpdateQty(item.id, item.quantity + 1)}
              aria-label="Increase quantity"
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--brand-surface)] text-[var(--brand-text)] cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="text-end">
            <p className="text-sm font-extrabold font-mono-num text-[var(--brand-text)]">
              {formatCurrency(item.totalPrice, restaurant.currencySymbol, locale)}
            </p>
            {item.quantity > 1 && (
              <p className="text-[11px] font-mono-num text-[var(--brand-text-subtle)]">
                {formatCurrency(
                  item.unitTotalPrice,
                  restaurant.currencySymbol,
                  locale
                )}{' '}
                × {item.quantity}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
