'use client';

import Image from 'next/image';
import { Plus } from 'lucide-react';
import type { Product, Restaurant } from '@/types';
import { useLanguageStore } from '@/store/useLanguageStore';
import { tText } from '@/lib/i18n';
import { formatCurrency } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  restaurant: Restaurant;
  onSelect: (product: Product) => void;
}

export function ProductCard({
  product,
  restaurant,
  onSelect,
}: ProductCardProps) {
  const locale = useLanguageStore((s) => s.locale);

  const effectivePrice = product.discountPrice ?? product.basePrice;

  return (
    <button
      type="button"
      onClick={() => onSelect(product)}
      className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-1.5 text-start shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[var(--brand-primary)]/70 hover:shadow-lg active:translate-y-0 sm:p-2"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[var(--brand-surface-soft)]">
        <Image
          src={product.imageUrl}
          alt={tText(product.name, locale)}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </div>

      <div className="flex min-h-20 flex-1 flex-col justify-between px-1.5 pb-1 pt-2 sm:min-h-24 sm:px-2 sm:pt-2.5">
        <div className="min-w-0">
          <h3 className="line-clamp-1 text-xs font-bold text-[var(--brand-text)] sm:text-sm">
            {tText(product.name, locale)}
          </h3>
          <p className="mt-0.5 line-clamp-1 text-[10px] leading-4 text-[var(--brand-text-muted)] sm:text-xs sm:leading-5">
            {tText(product.shortDescription, locale)}
          </p>
        </div>
        <div className="mt-2 flex items-center justify-between gap-1">
          <span className="shrink-0 text-xs font-extrabold tabular-nums text-[var(--brand-primary)] sm:text-sm">
            {formatCurrency(effectivePrice, restaurant.currencySymbol, locale)}
          </span>
          <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[var(--brand-primary)] text-[var(--brand-on-primary)] transition-transform group-hover:scale-105 sm:h-7 sm:w-7">
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </button>
  );
}
