'use client';

import { Moon, Sun } from 'lucide-react';
import { useThemeStore } from '@/store/useThemeStore';
import { useLanguageStore } from '@/store/useLanguageStore';
import { cn } from '@/lib/utils';

export function ThemeSwitcher({ className }: { className?: string }) {
  const { mode, toggleMode } = useThemeStore();
  const locale = useLanguageStore((s) => s.locale);

  const label =
    mode === 'light'
      ? locale === 'ar'
        ? 'تفعيل الوضع الداكن'
        : 'Switch to dark mode'
      : locale === 'ar'
        ? 'تفعيل الوضع الفاتح'
        : 'Switch to light mode';

  return (
    <button
      type="button"
      onClick={toggleMode}
      aria-label={label}
      title={label}
      className={cn(
        'inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--brand-border)] bg-[var(--brand-surface)] text-[var(--brand-text)] hover:bg-[var(--brand-surface-soft)] transition-colors cursor-pointer',
        className
      )}
    >
      {mode === 'light' ? (
        <Moon className="h-4 w-4 text-[var(--brand-primary)]" />
      ) : (
        <Sun className="h-4 w-4 text-[var(--brand-accent)]" />
      )}
    </button>
  );
}
