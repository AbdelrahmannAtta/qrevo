'use client';

import { Check, Gift } from 'lucide-react';
import type { LoyaltyAccount, LoyaltyProgram } from '@/types';
import { useLanguageStore } from '@/store/useLanguageStore';
import { getDictionary, tText } from '@/lib/i18n';
import { cn } from '@/lib/utils';

interface VisitProgressProps {
  program: LoyaltyProgram;
  account: LoyaltyAccount;
}

export function VisitProgress({ program, account }: VisitProgressProps) {
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);

  const target = program.visitTargetCount || account.requiredVisits;
  const completed = Math.min(account.completedVisits, target);
  const remaining = Math.max(0, target - completed);

  return (
    <section className="rounded-3xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-5 shadow-xs space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-bold">{dict.loyalty.visitsTitle}</h2>
          <p className="text-xs text-[var(--brand-text-muted)]">
            {dict.loyalty.visitsProgress}
          </p>
        </div>
        <span className="rounded-full bg-[var(--brand-primary-soft)] px-3 py-1 text-xs font-bold font-mono-num text-[var(--brand-primary)]">
          {completed} / {target}
        </span>
      </div>

      <div className="grid grid-cols-5 gap-2">
        {Array.from({ length: target }).map((_, idx) => {
          const stepNum = idx + 1;
          const isRewardStep = stepNum === target;
          const isDone = idx < completed;
          return (
            <div
              key={stepNum}
              className={cn(
                'flex flex-col items-center justify-center rounded-2xl border p-2.5 text-center transition-all',
                isDone
                  ? 'border-[var(--brand-success)] bg-[var(--brand-success-soft)] text-[var(--brand-success)]'
                  : isRewardStep
                    ? 'border-[var(--brand-accent)] bg-[var(--brand-warning-soft)] text-[var(--brand-accent)]'
                    : 'border-[var(--brand-border)] bg-[var(--brand-surface-soft)] text-[var(--brand-text-subtle)]'
              )}
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/80 mb-1 shadow-2xs">
                {isDone ? (
                  <Check className="h-4 w-4" />
                ) : isRewardStep ? (
                  <Gift className="h-4 w-4" />
                ) : (
                  <span className="text-xs font-mono-num font-bold">
                    {stepNum}
                  </span>
                )}
              </span>
              <span className="text-[10px] font-bold">
                {isRewardStep
                  ? dict.common.free
                  : `${dict.loyalty.visitOrderLabel} ${stepNum}`}
              </span>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl bg-[var(--brand-surface-soft)] p-3.5 text-xs space-y-1">
        <p className="font-bold text-[var(--brand-text)]">
          {dict.loyalty.visitRewardLabel}:{' '}
          <span className="text-[var(--brand-primary)]">
            {tText(program.visitRewardDescription, locale)}
          </span>
        </p>
        {remaining > 0 && (
          <p className="text-[var(--brand-text-muted)]">
            <strong className="font-mono-num">{remaining}</strong>{' '}
            {dict.loyalty.remainingVisits}
          </p>
        )}
      </div>
    </section>
  );
}
