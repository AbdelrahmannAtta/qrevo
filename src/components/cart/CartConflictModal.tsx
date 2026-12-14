'use client';

import { AlertTriangle } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { useLanguageStore } from '@/store/useLanguageStore';
import { getDictionary } from '@/lib/i18n';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';

export function CartConflictModal() {
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);

  const pendingConflictItem = useCartStore((s) => s.pendingConflictItem);
  const confirmReplaceCartWithPending = useCartStore(
    (s) => s.confirmReplaceCartWithPending
  );
  const cancelReplaceCart = useCartStore((s) => s.cancelReplaceCart);

  return (
    <Modal
      isOpen={Boolean(pendingConflictItem)}
      onClose={cancelReplaceCart}
      size="sm"
      title={dict.cart.differentRestaurantTitle}
      closeAriaLabel={dict.common.close}
    >
      <div className="space-y-5">
        <div className="flex items-start gap-3 rounded-2xl bg-[var(--brand-warning-soft)] p-3.5 text-[var(--brand-warning)]">
          <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" />
          <p className="text-sm text-[var(--brand-text)] leading-relaxed">
            {dict.cart.differentRestaurantDesc}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2.5">
          <Button
            variant="outline"
            fullWidth
            onClick={cancelReplaceCart}
          >
            {dict.cart.keepExisting}
          </Button>
          <Button
            variant="primary"
            fullWidth
            onClick={confirmReplaceCartWithPending}
          >
            {dict.cart.replaceCart}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
