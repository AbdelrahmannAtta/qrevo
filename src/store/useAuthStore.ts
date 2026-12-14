'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AuthSession, Customer } from '@/types';

interface AuthState {
  session: AuthSession | null;
  favoritesByRestaurant: Record<string, string[]>;
  setAuthSession: (session: AuthSession | null) => void;
  updateCustomer: (customer: Customer) => void;
  toggleFavoriteLocal: (restaurantId: string, productId: string) => boolean;
  setFavoritesForRestaurant: (restaurantId: string, productIds: string[]) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      session: null,
      favoritesByRestaurant: {},

      setAuthSession: (session) => set({ session }),

      updateCustomer: (customer) =>
        set((state) => ({
          session: state.session
            ? { ...state.session, customer }
            : {
              customer,
              isAuthenticated: true,
              authenticatedAt: new Date().toISOString(),
            },
        })),

      toggleFavoriteLocal: (restaurantId, productId) => {
        const current = get().favoritesByRestaurant[restaurantId] || [];
        const exists = current.includes(productId);
        const next = exists
          ? current.filter((id) => id !== productId)
          : [...current, productId];
        set((state) => ({
          favoritesByRestaurant: {
            ...state.favoritesByRestaurant,
            [restaurantId]: next,
          },
        }));
        return !exists;
      },

      setFavoritesForRestaurant: (restaurantId, productIds) =>
        set((state) => ({
          favoritesByRestaurant: {
            ...state.favoritesByRestaurant,
            [restaurantId]: productIds,
          },
        })),

      logout: () => set({ session: null }),
    }),
    {
      name: 'qrevo-customer-auth',
    }
  )
);
