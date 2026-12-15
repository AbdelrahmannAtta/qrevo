'use client';

import * as React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  closeAriaLabel?: string;
}

const sizeMap = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-2xl',
  xl: 'max-w-3xl',
};

export function Modal({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  size = 'md',
  closeAriaLabel = 'Close',
}: ModalProps) {
  React.useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex w-full items-center justify-center overflow-y-auto p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className={cn(
              'relative z-10 flex min-w-0 w-full flex-col',
              'max-w-[calc(100vw-24px)]',
              'max-h-[calc(100dvh-24px)] sm:max-h-[90dvh]',
              'overflow-hidden rounded-2xl sm:rounded-3xl',
              'border border-[var(--brand-border)]',
              'bg-[var(--brand-surface)] text-[var(--brand-text)] shadow-2xl',
              sizeMap[size]
            )}
          >
            {(title || subtitle) && (
              <div className="flex shrink-0 items-start justify-between gap-3 border-b border-[var(--brand-border)] px-4 py-3.5 sm:px-5 sm:py-4">
                <div className="min-w-0">
                  {title && (
                    <h2 className="break-words text-base font-bold text-[var(--brand-text)] sm:text-lg">
                      {title}
                    </h2>
                  )}

                  {subtitle && (
                    <p className="mt-0.5 text-xs text-[var(--brand-text-muted)] sm:text-sm">
                      {subtitle}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label={closeAriaLabel}
                  className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[var(--brand-surface-soft)] text-[var(--brand-text-muted)] transition-colors hover:text-[var(--brand-text)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}

            <div className="min-h-0 min-w-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain px-4 py-4 pb-safe sm:p-5">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export { Modal as Dialog };
