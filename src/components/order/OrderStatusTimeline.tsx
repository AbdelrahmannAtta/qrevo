'use client';

import { Check, CircleDot, XCircle } from 'lucide-react';
import type { Order } from '@/types';
import { useLanguageStore } from '@/store/useLanguageStore';
import { getDictionary, tText } from '@/lib/i18n';
import { cn, formatTimeOnly } from '@/lib/utils';

export function OrderStatusTimeline({ order }: { order: Order }) {
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);

  if (order.status === 'rejected' || order.status === 'cancelled') {
    const reason =
      order.status === 'rejected'
        ? tText(order.rejectionReason, locale)
        : tText(order.cancellationReason, locale);

    return (
      <div className="rounded-2xl border border-[var(--brand-error)]/40 bg-[var(--brand-error-soft)] p-4 flex items-start gap-3">
        <XCircle className="h-6 w-6 text-[var(--brand-error)] shrink-0 mt-0.5" />
        <div>
          <h3 className="text-sm sm:text-base font-bold text-[var(--brand-error)]">
            {order.status === 'rejected'
              ? dict.order.rejectedBannerTitle
              : dict.order.cancelledBannerTitle}
          </h3>
          {reason && (
            <p className="mt-1 text-xs sm:text-sm text-[var(--brand-text)]">
              {reason}
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <ol className="space-y-4">
      {order.timeline.map((step, idx) => {
        const isLast = idx === order.timeline.length - 1;
        return (
          <li key={step.status} className="relative flex items-start gap-3.5">
            {!isLast && (
              <span
                aria-hidden="true"
                className={cn(
                  'absolute top-8 start-[15px] h-[calc(100%-8px)] w-0.5',
                  step.isCompleted
                    ? 'bg-[var(--brand-success)]'
                    : 'bg-[var(--brand-border)]'
                )}
              />
            )}

            <span
              className={cn(
                'relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 transition-colors',
                step.isCompleted
                  ? 'border-[var(--brand-success)] bg-[var(--brand-success)] text-white'
                  : step.isCurrent
                    ? 'border-[var(--brand-primary)] bg-[var(--brand-primary-soft)] text-[var(--brand-primary)]'
                    : 'border-[var(--brand-border)] bg-[var(--brand-surface)] text-[var(--brand-text-subtle)]'
              )}
            >
              {step.isCompleted ? (
                <Check className="h-4 w-4" />
              ) : step.isCurrent ? (
                <CircleDot className="h-4 w-4 animate-pulse" />
              ) : (
                <span className="h-2 w-2 rounded-full bg-current" />
              )}
            </span>

            <div className="flex-1 min-w-0 pt-0.5 pb-1">
              <div className="flex items-center justify-between gap-2">
                <p
                  className={cn(
                    'text-sm font-bold',
                    step.isCurrent
                      ? 'text-[var(--brand-primary)]'
                      : step.isCompleted
                        ? 'text-[var(--brand-text)]'
                        : 'text-[var(--brand-text-subtle)]'
                  )}
                >
                  {tText(step.label, locale)}
                </p>
                {step.timestamp && (
                  <span className="text-[11px] font-mono-num text-[var(--brand-text-subtle)]">
                    {formatTimeOnly(step.timestamp, locale)}
                  </span>
                )}
              </div>
              <p className="text-xs text-[var(--brand-text-muted)]">
                {tText(step.description, locale)}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
