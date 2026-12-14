'use client';

import * as React from 'react';
import { CheckCircle2, Tag, X } from 'lucide-react';
import { couponService } from '@/services';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useCartStore } from '@/store/useCartStore';
import { useToastStore } from '@/store/useToastStore';
import { getDictionary, tText } from '@/lib/i18n';
import { Button } from '@/components/ui/Button';

interface CouponInputProps {
  restaurantId: string;
  subtotal: number;
}

export function CouponInput({ restaurantId, subtotal }: CouponInputProps) {
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);
  const pushToast = useToastStore((s) => s.pushToast);

  const appliedCoupon = useCartStore((s) => s.appliedCoupon);
  const setAppliedCoupon = useCartStore((s) => s.setAppliedCoupon);

  const [code, setCode] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setIsLoading(true);
    try {
      const res = await couponService.validateCoupon(
        restaurantId,
        code,
        subtotal
      );
      if (res.isValid) {
        setAppliedCoupon({
          code: res.code,
          discountAmount: res.discountAmount,
          discountType: res.discountType || 'fixed',
          description: res.message,
        });
        setCode('');
        pushToast({
          type: 'success',
          title: dict.checkout.couponApplied,
          description: tText(res.message, locale),
        });
      } else {
        setErrorMsg(tText(res.message, locale));
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (appliedCoupon) {
    return (
      <div className="flex items-center justify-between rounded-2xl border border-[var(--brand-success)]/40 bg-[var(--brand-success-soft)] px-4 py-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--brand-success)]" />
          <div className="min-w-0">
            <p className="text-sm font-bold text-[var(--brand-success)] font-mono-num">
              {appliedCoupon.code}
            </p>
            <p className="text-xs text-[var(--brand-text-muted)] truncate">
              {tText(appliedCoupon.description, locale)}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setAppliedCoupon(null)}
          aria-label={dict.checkout.removeCoupon}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-[var(--brand-text)] hover:text-[var(--brand-error)] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleApply} className="space-y-2">
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Tag className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--brand-text-subtle)]" />
          <input
            type="text"
            value={code}
            onChange={(e) => {
              setCode(e.target.value.toUpperCase());
              setErrorMsg(null);
            }}
            placeholder={dict.checkout.couponPlaceholder}
            aria-label={dict.checkout.couponTitle}
            className="w-full min-h-11 rounded-xl border border-[var(--brand-border)] bg-[var(--brand-surface)] ps-9 pe-3 text-sm uppercase font-mono-num focus:border-[var(--brand-primary)] focus:outline-none"
          />
        </div>
        <Button type="submit" variant="secondary" isLoading={isLoading}>
          {dict.checkout.applyCoupon}
        </Button>
      </div>
      {errorMsg && (
        <p role="alert" className="text-xs font-medium text-[var(--brand-error)]">
          {errorMsg}
        </p>
      )}
    </form>
  );
}
