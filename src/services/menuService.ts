import { isBackendConnected } from '@/config/env';
import { MOCK_CATEGORIES, MOCK_OFFERS, MOCK_PRODUCTS } from '@/data/mock/menus';
import type { Category, Offer, Product } from '@/types';
import { apiFetch, mockDelay } from './apiClient';

export interface RestaurantMenuPayload {
  categories: Category[];
  products: Product[];
  featuredProducts: Product[];
  bestsellerProducts: Product[];
  offers: Offer[];
}

export const menuService = {
  async getRestaurantMenu(restaurantId: string): Promise<RestaurantMenuPayload> {
    if (isBackendConnected()) {
      return apiFetch<RestaurantMenuPayload>(
        `/restaurants/${restaurantId}/menu`
      );
    }

    await mockDelay(220);

    const categories = MOCK_CATEGORIES.filter(
      (c) => c.restaurantId === restaurantId && c.isActive
    ).sort((a, b) => a.sortOrder - b.sortOrder);

    const products = MOCK_PRODUCTS.filter(
      (p) => p.restaurantId === restaurantId
    );

    const featuredProducts = products.filter((p) => p.isFeatured);
    const bestsellerProducts = products.filter((p) =>
      p.badges.includes('bestseller')
    );

    const now = Date.now();
    const offers = MOCK_OFFERS.filter(
      (o) =>
        o.restaurantId === restaurantId &&
        o.isActive &&
        new Date(o.startsAt).getTime() <= now &&
        new Date(o.expiresAt).getTime() >= now
    );

    return {
      categories,
      products,
      featuredProducts,
      bestsellerProducts,
      offers,
    };
  },
};
