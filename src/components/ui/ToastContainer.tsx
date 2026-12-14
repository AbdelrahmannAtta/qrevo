'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';
import { useToastStore, type ToastType } from '@/store/useToastStore';
import { cn } from '@/lib/utils';

const iconMap: Record<ToastType, React.ReactNode> = {
  success: <CheckCircle2 className="h-5 w-5 text-[var(--brand-success)]" />,
  error: <AlertCircle className="h-5 w-5 text-[var(--brand-error)]" />,
  warning: <AlertTriangle className="h-5 w-5 text-[var(--brand-warning)]" />,
  info: <Info className="h-5 w-5 text-[var(--brand-primary)]" />,
};

export function ToastContainer() {
  const { toasts, dismissToast } = useToastStore();

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed top-4 inset-x-4 sm:inset-x-auto sm:end-4 z-[100] flex flex-col items-stretch sm:items-end gap-2.5 max-w-md sm:w-96 mx-auto sm:mx-0"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            className={cn(
              'pointer-events-auto flex items-start gap-3 rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-3.5 shadow-lg'
            )}
          >
            <div className="mt-0.5 shrink-0">{iconMap[toast.type]}</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-[var(--brand-text)]">
                {toast.title}
              </p>
              {toast.description && (
                <p className="mt-0.5 text-xs text-[var(--brand-text-muted)] leading-relaxed">
                  {toast.description}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="rounded-lg p-1 text-[var(--brand-text-subtle)] hover:bg-[var(--brand-surface-soft)] hover:text-[var(--brand-text)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
