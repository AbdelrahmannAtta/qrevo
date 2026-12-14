import { isBackendConnected } from '@/config/env';
import { MOCK_PRODUCTS } from '@/data/mock/menus';
import type { Product } from '@/types';
import { apiFetch, mockDelay } from './apiClient';

export const productService = {
  async getProductById(
    restaurantId: string,
    productId: string
  ): Promise<Product | null> {
    if (isBackendConnected()) {
      return apiFetch<Product | null>(
        `/restaurants/${restaurantId}/products/${productId}`
      );
    }
    await mockDelay(150);
    return (
      MOCK_PRODUCTS.find(
        (p) => p.restaurantId === restaurantId && p.id === productId
      ) ?? null
    );
  },
};
