'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Clock, Flame, Heart, Plus, SlidersHorizontal } from 'lucide-react';
import type { Product, ProductBadge, Restaurant } from '@/types';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useAuthStore } from '@/store/useAuthStore';
import { useToastStore } from '@/store/useToastStore';
import { getDictionary, tText } from '@/lib/i18n';
import { buildRestaurantUrl, cn, formatCurrency } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';


const EMPTY_FAVORITES: string[] = [];

interface ProductCardProps {
  product: Product;
  restaurant: Restaurant;
  sessionQuery: { branchId?: string; tableId?: string; token?: string };
  onQuickSelect: (product: Product) => void;
}

export function ProductCard({
  product,
  restaurant,
  sessionQuery,
  onQuickSelect,
}: ProductCardProps) {
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);
  const pushToast = useToastStore((s) => s.pushToast);

  const favorites = useAuthStore(
    (s) => s.favoritesByRestaurant?.[restaurant.id] ?? EMPTY_FAVORITES
  );

  const toggleFavoriteLocal = useAuthStore(
    (s) => s.toggleFavoriteLocal
  );

  const isFav = favorites.includes(product.id);
  const isAvailable = product.availability === 'available';
  const hasOptions =
    product.variants.length > 0 || product.addonGroups.length > 0;

  const effectivePrice = product.discountPrice ?? product.basePrice;
  const originalPrice =
    product.originalPrice && product.originalPrice > effectivePrice
      ? product.originalPrice
      : undefined;

  const badgeLabelMap: Record<ProductBadge, { label: string; tone: 'primary' | 'accent' | 'success' | 'warning' }> = {
    bestseller: { label: dict.menu.badgeBestseller, tone: 'accent' },
    popular: { label: dict.menu.badgePopular, tone: 'primary' },
    recommended: { label: dict.menu.badgeRecommended, tone: 'success' },
    new: { label: dict.menu.badgeNew, tone: 'primary' },
    special_offer: { label: dict.menu.badgeOffer, tone: 'warning' },
  };

  const availabilityLabel =
    product.availability === 'sold_out'
      ? dict.menu.soldOut
      : product.availability === 'temporarily_unavailable'
        ? dict.menu.tempUnavailable
        : product.availability === 'out_of_stock'
          ? dict.menu.outOfStock
          : dict.menu.available;

  const productHref = buildRestaurantUrl(
    restaurant.slug,
    `product/${product.id}`,
    sessionQuery
  );

  const handleFavClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleFavoriteLocal(restaurant.id, product.id);
    pushToast({
      type: 'info',
      title: added
        ? dict.account.addToFavorites
        : dict.account.removeFromFavorites,
      description: tText(product.name, locale),
    });
  };

  return (
    <article
      className={cn(
        'group flex flex-col rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-surface)] overflow-hidden transition-all duration-200 hover:shadow-md',
        !isAvailable && 'opacity-75'
      )}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--brand-surface-soft)]">
        <Link href={productHref} className="block h-full w-full">
          <Image
            src={product.imageUrl}
            alt={tText(product.name, locale)}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={cn(
              'object-cover transition-transform duration-300 group-hover:scale-105',
              !isAvailable && 'grayscale-[45%]'
            )}
          />
        </Link>

        <div className="absolute top-2.5 start-2.5 flex flex-wrap gap-1.5">
          {product.badges.slice(0, 2).map((badge) => {
            const cfg = badgeLabelMap[badge];
            return (
              <Badge key={badge} tone={cfg.tone} className="shadow-xs">
                {cfg.label}
              </Badge>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleFavClick}
          aria-label={
            isFav ? dict.account.removeFromFavorites : dict.account.addToFavorites
          }
          className="absolute top-2.5 end-2.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[var(--brand-text)] shadow-sm backdrop-blur-xs transition-transform active:scale-90 cursor-pointer"
        >
          <Heart
            className={cn(
              'h-4 w-4 transition-colors',
              isFav ? 'fill-red-500 text-red-500' : 'text-[#1B1612]'
            )}
          />
        </button>

        {!isAvailable && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/45 backdrop-blur-[1px]">
            <span className="rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold text-red-700 shadow">
              {availabilityLabel}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-4 gap-3">
        <div>
          <Link href={productHref} className="block">
            <h3 className="text-base font-bold text-[var(--brand-text)] group-hover:text-[var(--brand-primary)] transition-colors line-clamp-1">
              {tText(product.name, locale)}
            </h3>
          </Link>
          <p className="mt-1 text-xs sm:text-sm text-[var(--brand-text-muted)] line-clamp-2 leading-relaxed">
            {tText(product.shortDescription, locale)}
          </p>
        </div>

        <div className="flex items-center gap-3 text-[11px] text-[var(--brand-text-subtle)]">
          {product.calories && (
            <span className="inline-flex items-center gap-1">
              <Flame className="h-3.5 w-3.5 text-[var(--brand-accent)]" />
              <span className="font-mono-num">{product.calories}</span>{' '}
              {dict.common.calories}
            </span>
          )}
          {product.prepTimeMinutes && (
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              <span className="font-mono-num">{product.prepTimeMinutes}</span>{' '}
              {dict.common.minutes}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--brand-border)]">
          <div className="flex flex-col">
            <span className="text-base font-extrabold font-mono-num text-[var(--brand-text)]">
              {formatCurrency(effectivePrice, restaurant.currencySymbol, locale)}
            </span>
            {originalPrice && (
              <span className="text-xs line-through font-mono-num text-[var(--brand-text-subtle)]">
                {formatCurrency(originalPrice, restaurant.currencySymbol, locale)}
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={!isAvailable}
            onClick={() => onQuickSelect(product)}
            className={cn(
              'inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 min-h-10 text-xs sm:text-sm font-semibold transition-all cursor-pointer',
              isAvailable
                ? 'bg-[var(--brand-primary)] text-[var(--brand-on-primary)] hover:bg-[var(--brand-primary-hover)] shadow-xs active:scale-95'
                : 'bg-[var(--brand-surface-soft)] text-[var(--brand-text-subtle)] cursor-not-allowed'
            )}
          >
            {!isAvailable ? (
              <span>{dict.menu.unavailableBtn}</span>
            ) : hasOptions ? (
              <>
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>{dict.menu.customize}</span>
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" />
                <span>{dict.menu.addToCart}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
