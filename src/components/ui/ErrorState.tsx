import * as React from 'react';
import { AlertTriangle } from 'lucide-react';
import { Button } from './Button';
import { cn } from '@/lib/utils';

interface ErrorStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  onRetry?: () => void;
  retryLabel?: string;
  secondaryAction?: React.ReactNode;
  className?: string;
}

export function ErrorState({
  icon,
  title,
  description,
  onRetry,
  retryLabel = 'Retry',
  secondaryAction,
  className,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn(
        'flex flex-col items-center justify-center text-center rounded-3xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-8 sm:p-10 shadow-sm',
        className
      )}
    >
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--brand-error-soft)] text-[var(--brand-error)]">
        {icon || <AlertTriangle className="h-7 w-7" />}
      </div>
      <h3 className="text-lg sm:text-xl font-bold text-[var(--brand-text)]">
        {title}
      </h3>
      {description && (
        <p className="mt-2 max-w-md text-sm text-[var(--brand-text-muted)] leading-relaxed">
          {description}
        </p>
      )}
      {(onRetry || secondaryAction) && (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {onRetry && (
            <Button onClick={onRetry} variant="primary">
              {retryLabel}
            </Button>
          )}
          {secondaryAction}
        </div>
      )}
    </div>
  );
}
