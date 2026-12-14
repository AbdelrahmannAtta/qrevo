import * as React from 'react';
import { cn } from '@/lib/utils';

export type BadgeTone =
  | 'neutral'
  | 'primary'
  | 'success'
  | 'warning'
  | 'error'
  | 'accent';

const toneClasses: Record<BadgeTone, string> = {
  neutral:
    'bg-[var(--brand-surface-soft)] text-[var(--brand-text-muted)] border-[var(--brand-border)]',
  primary:
    'bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] border-transparent',
  success:
    'bg-[var(--brand-success-soft)] text-[var(--brand-success)] border-transparent',
  warning:
    'bg-[var(--brand-warning-soft)] text-[var(--brand-warning)] border-transparent',
  error:
    'bg-[var(--brand-error-soft)] text-[var(--brand-error)] border-transparent',
  accent:
    'bg-[var(--brand-accent)]/15 text-[var(--brand-accent)] border-transparent',
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
}

export function Badge({
  tone = 'neutral',
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap',
        toneClasses[tone],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
