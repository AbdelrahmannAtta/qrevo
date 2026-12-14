import * as React from 'react';
import { cn } from '@/lib/utils';

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center text-center rounded-3xl border border-dashed border-[var(--brand-border-strong)] bg-[var(--brand-surface)] p-8 sm:p-10',
        className
      )}
    >
      {icon && (
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--brand-surface-soft)] text-[var(--brand-text-muted)]">
          {icon}
        </div>
      )}
      <h3 className="text-base sm:text-lg font-bold text-[var(--brand-text)]">
        {title}
      </h3>
      {description && (
        <p className="mt-1.5 max-w-md text-sm text-[var(--brand-text-muted)] leading-relaxed">
          {description}
        </p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
