'use client';

import {
  Beef,
  CakeSlice,
  Coffee,
  CupSoda,
  Pizza,
  Utensils,
} from 'lucide-react';
import type { Category } from '@/types';
import { useLanguageStore } from '@/store/useLanguageStore';
import { getDictionary, tText } from '@/lib/i18n';
import { cn } from '@/lib/utils';

interface CategoryNavigationProps {
  categories: Category[];
  activeCategoryId: string;
  onSelect: (categoryId: string) => void;
}

function categoryIcon(category: Category) {
  const name = `${category.name.en} ${category.name.ar}`.toLowerCase();
  if (/burger|sandwich|برجر|ساندويتش/.test(name)) return Beef;
  if (/pizza|بيتزا/.test(name)) return Pizza;
  if (/coffee|قهوة|bakery|مخبوزات/.test(name)) return Coffee;
  if (/drink|مشروب|refresh/.test(name)) return CupSoda;
  if (/dessert|حلويات/.test(name)) return CakeSlice;
  return Utensils;
}

export function CategoryNavigation({
  categories,
  activeCategoryId,
  onSelect,
}: CategoryNavigationProps) {
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);

  const chipClass = (active: boolean) =>
    cn(
      'inline-flex max-w-full min-h-10 items-center gap-1.5 rounded-full border px-3 py-1.5 text-start text-xs font-semibold leading-4 transition-colors cursor-pointer sm:px-4',
      active
        ? 'border-[var(--brand-primary)] bg-[var(--brand-primary)] text-[var(--brand-on-primary)] shadow-sm'
        : 'border-[var(--brand-border)] bg-[var(--brand-surface)] text-[var(--brand-text-muted)] hover:border-[var(--brand-primary)]/60 hover:text-[var(--brand-text)]'
    );

  return (
    <nav
      aria-label="Menu categories"
      className="sticky top-0 z-20 -mx-4 min-w-0 border-y border-[var(--brand-border)] bg-[var(--brand-bg)]/95 px-4 py-2 backdrop-blur-md sm:mx-0 sm:px-0"
    >
      <div className="flex min-w-0 flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onSelect('all')}
          className={chipClass(activeCategoryId === 'all')}
        >
          <Utensils className="h-3.5 w-3.5 shrink-0" />
          <span>{dict.menu.allCategories}</span>
        </button>

        {categories.map((cat) => {
          const active = activeCategoryId === cat.id;
          const Icon = categoryIcon(cat);
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelect(cat.id)}
              className={chipClass(active)}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span>{tText(cat.name, locale)}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
