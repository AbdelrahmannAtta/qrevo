'use client';

import type { PriceSummary } from '@/types';
import { useLanguageStore } from '@/store/useLanguageStore';
import { getDictionary, tText } from '@/lib/i18n';
import { formatCurrency } from '@/lib/utils';

export function CartSummary({ summary }: { summary: PriceSummary }) {
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);

  return (
    <div className="space-y-2.5 rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-surface-soft)] p-4 text-sm">
      <div className="flex items-center justify-between text-[var(--brand-text-muted)]">
        <span>{dict.cart.subtotal}</span>
        <span className="font-mono-num font-semibold text-[var(--brand-text)]">
          {formatCurrency(summary.subtotal, summary.currencySymbol, locale)}
        </span>
      </div>

      {summary.itemDiscounts > 0 && (
        <div className="flex items-center justify-between text-[var(--brand-success)]">
          <span>{dict.cart.itemDiscounts}</span>
          <span className="font-mono-num font-semibold">
            -{formatCurrency(summary.itemDiscounts, summary.currencySymbol, locale)}
          </span>
        </div>
      )}

      {summary.couponDiscount > 0 && (
        <div className="flex items-center justify-between text-[var(--brand-success)]">
          <span>{dict.cart.couponDiscount}</span>
          <span className="font-mono-num font-semibold">
            -{formatCurrency(summary.couponDiscount, summary.currencySymbol, locale)}
          </span>
        </div>
      )}

      {summary.loyaltyDiscount > 0 && (
        <div className="flex items-center justify-between text-[var(--brand-success)]">
          <span>{dict.cart.loyaltyDiscount}</span>
          <span className="font-mono-num font-semibold">
            -{formatCurrency(summary.loyaltyDiscount, summary.currencySymbol, locale)}
          </span>
        </div>
      )}

      {summary.taxAmount > 0 && (
        <div className="flex items-center justify-between text-[var(--brand-text-muted)]">
          <span>{tText(summary.taxLabel, locale) || dict.cart.tax}</span>
          <span className="font-mono-num font-semibold text-[var(--brand-text)]">
            {formatCurrency(summary.taxAmount, summary.currencySymbol, locale)}
          </span>
        </div>
      )}

      {summary.serviceChargeAmount > 0 && (
        <div className="flex items-center justify-between text-[var(--brand-text-muted)]">
          <span>
            {tText(summary.serviceChargeLabel, locale) || dict.cart.serviceCharge}
          </span>
          <span className="font-mono-num font-semibold text-[var(--brand-text)]">
            {formatCurrency(
              summary.serviceChargeAmount,
              summary.currencySymbol,
              locale
            )}
          </span>
        </div>
      )}

      {summary.deliveryFee > 0 && (
        <div className="flex items-center justify-between text-[var(--brand-text-muted)]">
          <span>{dict.cart.deliveryFee}</span>
          <span className="font-mono-num font-semibold text-[var(--brand-text)]">
            {formatCurrency(summary.deliveryFee, summary.currencySymbol, locale)}
          </span>
        </div>
      )}

      <div className="flex items-center justify-between border-t border-[var(--brand-border-strong)] pt-2.5 text-base font-extrabold text-[var(--brand-text)]">
        <span>{dict.cart.total}</span>
        <span className="font-mono-num text-[var(--brand-primary)]">
          {formatCurrency(summary.totalAmount, summary.currencySymbol, locale)}
        </span>
      </div>
    </div>
  );
}
