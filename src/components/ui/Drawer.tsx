'use client';

import * as React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  side?: 'end' | 'bottom';
  closeAriaLabel?: string;
}

export function Drawer({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  footer,
  side = 'end',
  closeAriaLabel = 'Close',
}: DrawerProps) {
  React.useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
          />

          <motion.div
            initial={side === 'bottom' ? { y: '100%' } : { opacity: 0, x: 36 }}
            animate={side === 'bottom' ? { y: 0 } : { opacity: 1, x: 0 }}
            exit={side === 'bottom' ? { y: '100%' } : { opacity: 0, x: 36 }}
            transition={{ type: 'spring', damping: 30, stiffness: 320 }}
            className={cn(
              'relative z-10 flex flex-col bg-[var(--brand-surface)] text-[var(--brand-text)] shadow-2xl border-[var(--brand-border)]',
              side === 'bottom'
                ? 'mt-auto w-full max-h-[88dvh] rounded-t-3xl border-t'
                : 'h-full w-full max-w-md border-s'
            )}
          >
            <div className="flex items-start justify-between gap-3 border-b border-[var(--brand-border)] px-5 py-4">
              <div className="min-w-0">
                <h2 className="text-base sm:text-lg font-bold">{title}</h2>
                {subtitle && (
                  <p className="mt-0.5 text-xs text-[var(--brand-text-muted)]">
                    {subtitle}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={closeAriaLabel}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--brand-surface-soft)] text-[var(--brand-text-muted)] hover:text-[var(--brand-text)] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">{children}</div>

            {footer && (
              <div className="border-t border-[var(--brand-border)] bg-[var(--brand-surface)] p-4 pb-safe">
                {footer}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
