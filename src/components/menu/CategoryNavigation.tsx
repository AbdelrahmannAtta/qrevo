'use client';

import type { Category } from '@/types';
import { useLanguageStore } from '@/store/useLanguageStore';
import { getDictionary, tText } from '@/lib/i18n';
import { cn } from '@/lib/utils';

interface CategoryNavigationProps {
  categories: Category[];
  activeCategoryId: string;
  onSelect: (categoryId: string) => void;
}

export function CategoryNavigation({
  categories,
  activeCategoryId,
  onSelect,
}: CategoryNavigationProps) {
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);

  return (
    <nav
      aria-label="Menu categories"
      className="sticky top-[64px] z-20 -mx-4 px-4 sm:mx-0 sm:px-0 py-2 bg-[var(--brand-bg)]/95 backdrop-blur-md"
    >
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        <button
          type="button"
          onClick={() => onSelect('all')}
          className={cn(
            'min-h-10 shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer border',
            activeCategoryId === 'all'
              ? 'bg-[var(--brand-primary)] text-[var(--brand-on-primary)] border-[var(--brand-primary)] shadow-sm'
              : 'bg-[var(--brand-surface)] text-[var(--brand-text-muted)] border-[var(--brand-border)] hover:text-[var(--brand-text)]'
          )}
        >
          {dict.menu.allCategories}
        </button>

        {categories.map((cat) => {
          const active = activeCategoryId === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelect(cat.id)}
              className={cn(
                'min-h-10 shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer border',
                active
                  ? 'bg-[var(--brand-primary)] text-[var(--brand-on-primary)] border-[var(--brand-primary)] shadow-sm'
                  : 'bg-[var(--brand-surface)] text-[var(--brand-text-muted)] border-[var(--brand-border)] hover:text-[var(--brand-text)]'
              )}
            >
              {tText(cat.name, locale)}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
