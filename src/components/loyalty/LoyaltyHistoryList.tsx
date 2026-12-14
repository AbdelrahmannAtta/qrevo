'use client';

import { ArrowDownLeft, ArrowUpRight, History } from 'lucide-react';
import type { LoyaltyTransaction } from '@/types';
import { useLanguageStore } from '@/store/useLanguageStore';
import { getDictionary, tText } from '@/lib/i18n';
import { cn, formatDateTime } from '@/lib/utils';

export function LoyaltyHistoryList({
  transactions,
}: {
  transactions: LoyaltyTransaction[];
}) {
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);

  return (
    <section className="rounded-3xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-5 shadow-xs space-y-4">
      <div className="flex items-center gap-2">
        <History className="h-5 w-5 text-[var(--brand-primary)]" />
        <h2 className="text-base font-bold">{dict.loyalty.historyTitle}</h2>
      </div>

      {transactions.length === 0 ? (
        <p className="text-sm text-[var(--brand-text-muted)]">
          {dict.loyalty.noHistory}
        </p>
      ) : (
        <div className="divide-y divide-[var(--brand-border)]">
          {transactions.map((tx) => {
            const isPositive = tx.pointsDelta >= 0;
            return (
              <div
                key={tx.id}
                className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={cn(
                      'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl',
                      isPositive
                        ? 'bg-[var(--brand-success-soft)] text-[var(--brand-success)]'
                        : 'bg-[var(--brand-primary-soft)] text-[var(--brand-primary)]'
                    )}
                  >
                    {isPositive ? (
                      <ArrowUpRight className="h-4 w-4" />
                    ) : (
                      <ArrowDownLeft className="h-4 w-4" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold truncate">
                      {tText(tx.description, locale)}
                    </p>
                    <p className="text-xs text-[var(--brand-text-subtle)]">
                      {formatDateTime(tx.createdAt, locale)}
                    </p>
                  </div>
                </div>
                <span
                  className={cn(
                    'text-sm font-extrabold font-mono-num shrink-0',
                    isPositive
                      ? 'text-[var(--brand-success)]'
                      : 'text-[var(--brand-error)]'
                  )}
                >
                  {isPositive ? `+${tx.pointsDelta}` : tx.pointsDelta}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
