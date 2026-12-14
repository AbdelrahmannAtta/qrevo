import { isBackendConnected } from '@/config/env';
import { MOCK_OFFERS } from '@/data/mock/menus';
import type { Offer } from '@/types';
import { apiFetch, mockDelay } from './apiClient';

export const offerService = {
  async getActiveOffers(restaurantId: string): Promise<Offer[]> {
    if (isBackendConnected()) {
      return apiFetch<Offer[]>(`/restaurants/${restaurantId}/offers`);
    }
    await mockDelay(140);
    const now = Date.now();
    return MOCK_OFFERS.filter(
      (offer) =>
        offer.restaurantId === restaurantId &&
        offer.isActive &&
        new Date(offer.startsAt).getTime() <= now &&
        new Date(offer.expiresAt).getTime() >= now
    );
  },
};
