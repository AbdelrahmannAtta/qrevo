'use client';

import type { CartItem, Product, Restaurant } from '@/types';
import { useLanguageStore } from '@/store/useLanguageStore';
import { getDictionary, tText } from '@/lib/i18n';
import { Modal } from '@/components/ui/Modal';
import { ProductCustomization } from './ProductCustomization';

interface ProductDetailsModalProps {
  product: Product | null;
  restaurant: Restaurant;
  branchId: string;
  tableId?: string;
  editingCartItem?: CartItem | null;
  onClose: () => void;
}

export function ProductDetailsModal({
  product,
  restaurant,
  branchId,
  tableId,
  editingCartItem,
  onClose,
}: ProductDetailsModalProps) {
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);

  return (
    <Modal
      isOpen={Boolean(product)}
      onClose={onClose}
      size="lg"
      title={product ? tText(product.name, locale) : dict.product.detailsTitle}
      closeAriaLabel={dict.common.close}
    >
      {product && (
        <ProductCustomization
          product={product}
          restaurant={restaurant}
          branchId={branchId}
          tableId={tableId}
          editingCartItem={editingCartItem}
          onSuccess={onClose}
        />
      )}
    </Modal>
  );
}
