
'use client';

import { useRef } from 'react';
import { Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Product, Restaurant } from '@/types';
import { useLanguageStore } from '@/store/useLanguageStore';
import { getDictionary } from '@/lib/i18n';
import { ProductCard } from './ProductCard';

interface FeaturedProductsProps {
  title?: string;
  products: Product[];
  restaurant: Restaurant;
  sessionQuery: { branchId?: string; tableId?: string; token?: string };
  onQuickSelect: (product: Product) => void;
}

export function FeaturedProducts({
  title,
  products,
  restaurant,
  sessionQuery,
  onQuickSelect,
}: FeaturedProductsProps) {
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);

  const sliderRef = useRef<HTMLDivElement>(null);

  if (products.length === 0) return null;

  const scrollSlider = (direction: 'prev' | 'next') => {
    const slider = sliderRef.current;
    if (!slider) return;

    const card = slider.querySelector<HTMLElement>('[data-slider-card]');
    const cardWidth = card?.offsetWidth ?? 300;
    const gap = 16;

    slider.scrollBy({
      left: direction === 'next'
        ? cardWidth + gap
        : -(cardWidth + gap),
      behavior: 'smooth',
    });
  };

  return (
    <section className="space-y-4 w-full min-w-0">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <Sparkles className="h-5 w-5 shrink-0 text-[var(--brand-accent)]" />

          <h2 className="text-lg font-extrabold text-[var(--brand-text)] truncate">
            {title || dict.menu.featuredTitle}
          </h2>
        </div>

        {/* Slider Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => scrollSlider('prev')}
            aria-label="Previous products"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--brand-border)] bg-[var(--brand-surface)] text-[var(--brand-text)] hover:bg-[var(--brand-surface-soft)] transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => scrollSlider('next')}
            aria-label="Next products"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--brand-border)] bg-[var(--brand-surface)] text-[var(--brand-text)] hover:bg-[var(--brand-surface-soft)] transition-colors"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Slider */}
      <div
        ref={sliderRef}
        className="flex w-full min-w-0 gap-4 overflow-x-auto overflow-y-hidden no-scrollbar pb-2 snap-x snap-mandatory scroll-smooth"
      >
        {products.map((product) => (
          <div
            key={product.id}
            data-slider-card
            className="w-[275px] sm:w-[300px] shrink-0 snap-start"
          >
            <ProductCard
              product={product}
              restaurant={restaurant}
              sessionQuery={sessionQuery}
              onQuickSelect={onQuickSelect}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
