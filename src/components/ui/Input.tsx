'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  startIcon?: React.ReactNode;
  endAdornment?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      label,
      error,
      hint,
      startIcon,
      endAdornment,
      id,
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId();
    const inputId = id || generatedId;

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-[var(--brand-text)]"
          >
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {startIcon && (
            <span className="pointer-events-none absolute start-3.5 text-[var(--brand-text-subtle)]">
              {startIcon}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            aria-invalid={Boolean(error)}
            className={cn(
              'w-full min-h-11 rounded-xl border bg-[var(--brand-surface)] px-3.5 py-2.5 text-sm text-[var(--brand-text)] placeholder:text-[var(--brand-text-subtle)] transition-colors',
              'border-[var(--brand-border)] focus:border-[var(--brand-primary)] focus:outline-none',
              Boolean(startIcon) && 'ps-10',
              Boolean(endAdornment) && 'pe-11',
              Boolean(error) && 'border-[var(--brand-error)]',
              className
            )}
            {...props}
          />
          {endAdornment && (
            <span className="absolute end-2.5 flex items-center">
              {endAdornment}
            </span>
          )}
        </div>
        {error ? (
          <p role="alert" className="text-xs font-medium text-[var(--brand-error)]">
            {error}
          </p>
        ) : hint ? (
          <p className="text-xs text-[var(--brand-text-muted)]">{hint}</p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = 'Input';
