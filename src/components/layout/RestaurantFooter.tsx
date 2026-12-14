'use client';

import Link from 'next/link';
import { QrCode } from 'lucide-react';
import type { Branch, Restaurant } from '@/types';
import { useLanguageStore } from '@/store/useLanguageStore';
import { getDictionary, tText } from '@/lib/i18n';
import { LanguageSwitcher } from './LanguageSwitcher';

export function RestaurantFooter({
  restaurant,
  branch,
}: {
  restaurant: Restaurant;
  branch: Branch;
}) {
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);

  return (
    <footer className="mt-auto border-t border-[var(--brand-border)] bg-[var(--brand-surface)] py-6 pb-28 md:pb-8">
      <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 text-xs text-[var(--brand-text-muted)]">
        <div className="text-center sm:text-start space-y-1">
          <p className="font-bold text-sm text-[var(--brand-text)]">
            {tText(restaurant.name, locale)} — {tText(branch.name, locale)}
          </p>
          <p>
            {tText(branch.address, locale)} • {tText(branch.openingHours, locale)}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--brand-border)] px-3 py-2 font-semibold text-[var(--brand-text)] hover:bg-[var(--brand-surface-soft)]"
          >
            <QrCode className="h-3.5 w-3.5 text-[var(--brand-primary)]" />
            <span>{dict.brand.poweredBy}</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
