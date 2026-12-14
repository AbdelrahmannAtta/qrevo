'use client';

import { Search, X } from 'lucide-react';
import { useLanguageStore } from '@/store/useLanguageStore';
import { getDictionary } from '@/lib/i18n';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  resultsCount?: number;
}

export function SearchBar({ value, onChange, resultsCount }: SearchBarProps) {
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);

  return (
    <div className="relative flex items-center">
      <Search className="pointer-events-none absolute start-3.5 h-4 w-4 text-[var(--brand-text-subtle)]" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={dict.menu.searchPlaceholder}
        aria-label={dict.common.search}
        className="w-full min-h-11 rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-surface)] ps-10 pe-24 py-2.5 text-sm text-[var(--brand-text)] placeholder:text-[var(--brand-text-subtle)] shadow-xs focus:border-[var(--brand-primary)] focus:outline-none"
      />
      {value.trim().length > 0 && (
        <div className="absolute end-2 flex items-center gap-1.5">
          {typeof resultsCount === 'number' && (
            <span className="rounded-lg bg-[var(--brand-surface-soft)] px-2 py-0.5 text-[11px] font-mono-num text-[var(--brand-text-muted)]">
              {resultsCount}
            </span>
          )}
          <button
            type="button"
            onClick={() => onChange('')}
            aria-label={dict.menu.clearSearch}
            className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--brand-surface-soft)] text-[var(--brand-text-muted)] hover:text-[var(--brand-text)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
