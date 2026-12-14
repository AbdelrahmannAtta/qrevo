'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Copy, Check, Tag } from 'lucide-react';
import * as React from 'react';
import type { Offer, Restaurant } from '@/types';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useToastStore } from '@/store/useToastStore';
import { getDictionary, tText } from '@/lib/i18n';
import { buildRestaurantUrl, formatCurrency } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

interface OffersCarouselProps {
  offers: Offer[];
  restaurant: Restaurant;
  sessionQuery: { branchId?: string; tableId?: string; token?: string };
}

export function OffersCarousel({
  offers,
  restaurant,
  sessionQuery,
}: OffersCarouselProps) {
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);
  const pushToast = useToastStore((s) => s.pushToast);
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  if (offers.length === 0) return null;

  const handleCopy = (offer: Offer) => {
    if (!offer.couponCode) return;
    navigator.clipboard?.writeText(offer.couponCode);
    setCopiedId(offer.id);
    pushToast({
      type: 'success',
      title: dict.common.copied,
      description: offer.couponCode,
    });
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section className="space-y-3">
      <div className="flex items-center gap-2">
        <Tag className="h-5 w-5 text-[var(--brand-primary)]" />
        <h2 className="text-lg font-extrabold text-[var(--brand-text)]">
          {dict.menu.offersTitle}
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {offers.map((offer) => (
          <div
            key={offer.id}
            className="flex flex-col sm:flex-row overflow-hidden rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-surface)] shadow-xs"
          >
            <div className="relative h-36 sm:h-auto sm:w-36 shrink-0 bg-[var(--brand-surface-soft)]">
              <Image
                src={offer.imageUrl}
                alt={tText(offer.title, locale)}
                fill
                sizes="(max-width: 640px) 100vw, 150px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-4 gap-2.5">
              <div>
                <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                  <Badge tone="warning">
                    {offer.discountPercent
                      ? `${offer.discountPercent}%`
                      : dict.offers.typeLimited}
                  </Badge>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-[var(--brand-text)]">
                  {tText(offer.title, locale)}
                </h3>
                <p className="mt-1 text-xs text-[var(--brand-text-muted)] line-clamp-2">
                  {tText(offer.description, locale)}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--brand-border)]">
                {offer.offerPrice !== undefined ? (
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm font-extrabold font-mono-num text-[var(--brand-primary)]">
                      {formatCurrency(
                        offer.offerPrice,
                        restaurant.currencySymbol,
                        locale
                      )}
                    </span>
                    {offer.originalPrice !== undefined && (
                      <span className="text-xs line-through font-mono-num text-[var(--brand-text-subtle)]">
                        {formatCurrency(
                          offer.originalPrice,
                          restaurant.currencySymbol,
                          locale
                        )}
                      </span>
                    )}
                  </div>
                ) : (
                  <span className="text-[11px] text-[var(--brand-text-subtle)]">
                    {tText(offer.terms, locale)}
                  </span>
                )}

                {offer.couponCode ? (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleCopy(offer)}
                  >
                    {copiedId === offer.id ? (
                      <Check className="h-3.5 w-3.5 text-[var(--brand-success)]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span className="font-mono-num">{offer.couponCode}</span>
                  </Button>
                ) : offer.linkedProductId ? (
                  <Link
                    href={buildRestaurantUrl(
                      restaurant.slug,
                      `product/${offer.linkedProductId}`,
                      sessionQuery
                    )}
                  >
                    <Button size="sm">{dict.offers.orderItem}</Button>
                  </Link>
                ) : null}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
