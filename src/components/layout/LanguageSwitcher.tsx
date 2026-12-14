'use client';

import { Globe } from 'lucide-react';
import { useLanguageStore } from '@/store/useLanguageStore';
import { cn } from '@/lib/utils';

export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, toggleLocale } = useLanguageStore();

  return (
    <button
      type="button"
      onClick={toggleLocale}
      aria-label={locale === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-xl border border-[var(--brand-border)] bg-[var(--brand-surface)] px-2.5 py-2 text-xs font-semibold text-[var(--brand-text)] hover:bg-[var(--brand-surface-soft)] transition-colors cursor-pointer min-h-10',
        className
      )}
    >
      <Globe className="h-3.5 w-3.5 text-[var(--brand-primary)]" />
      <span>{locale === 'ar' ? 'EN' : 'عربي'}</span>
    </button>
  );
}
