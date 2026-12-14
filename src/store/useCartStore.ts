'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  AppliedCoupon,
  AppliedReward,
  CartItem,
  OrderType,
} from '@/types';

const CART_EXPIRY_MS = 1000 * 60 * 60 * 6; // 6 hours session TTL

export interface PendingCartAddition {
  item: Omit<CartItem, 'id' | 'addedAt'>;
}

interface CartState {
  restaurantId: string | null;
  restaurantSlug: string | null;
  branchId: string | null;
  tableId: string | null;
  orderType: OrderType;
  items: CartItem[];
  appliedCoupon: AppliedCoupon | null;
  appliedReward: AppliedReward | null;
  updatedAt: number;
  isDrawerOpen: boolean;
  pendingConflictItem: {
    targetSlug: string;
    branchId?: string;
    tableId?: string;
    item: Omit<CartItem, 'id' | 'addedAt'>;
  } | null;

  openDrawer: () => void;
  closeDrawer: () => void;
  setOrderType: (type: OrderType) => void;
  bindSessionContext: (ctx: {
    restaurantId: string;
    restaurantSlug: string;
    branchId: string;
    tableId?: string;
  }) => void;
  addItem: (
    ctx: {
      restaurantId: string;
      restaurantSlug: string;
      branchId: string;
      tableId?: string;
    },
    item: Omit<CartItem, 'id' | 'addedAt'>
  ) => 'added' | 'conflict';
  confirmReplaceCartWithPending: () => void;
  cancelReplaceCart: () => void;
  updateItemQuantity: (itemId: string, quantity: number) => void;
  updateCartItem: (itemId: string, updated: Omit<CartItem, 'id' | 'addedAt'>) => void;
  removeItem: (itemId: string) => void;
  clearCart: () => void;
  setAppliedCoupon: (coupon: AppliedCoupon | null) => void;
  setAppliedReward: (reward: AppliedReward | null) => void;
  replaceValidatedItems: (items: CartItem[]) => void;
  purgeIfExpired: () => boolean;
}

function buildItemSignature(item: Omit<CartItem, 'id' | 'addedAt'>): string {
  const addonKey = [...item.addons]
    .sort((a, b) => a.addonId.localeCompare(b.addonId))
    .map((a) => `${a.groupId}:${a.addonId}`)
    .join('|');
  return `${item.productId}::${item.variantId || ''}::${addonKey}::${(item.specialInstructions || '').trim()}`;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      restaurantId: null,
      restaurantSlug: null,
      branchId: null,
      tableId: null,
      orderType: 'dine_in',
      items: [],
      appliedCoupon: null,
      appliedReward: null,
      updatedAt: Date.now(),
      isDrawerOpen: false,
      pendingConflictItem: null,

      openDrawer: () => set({ isDrawerOpen: true }),
      closeDrawer: () => set({ isDrawerOpen: false }),
      setOrderType: (orderType) => set({ orderType }),

      bindSessionContext: (ctx) => {
        const state = get();
        if (state.restaurantId === ctx.restaurantId) {
          set({
            branchId: ctx.branchId,
            tableId: ctx.tableId ?? null,
            orderType: ctx.tableId ? state.orderType : 'takeaway',
          });
        } else if (state.items.length === 0) {
          set({
            restaurantId: ctx.restaurantId,
            restaurantSlug: ctx.restaurantSlug,
            branchId: ctx.branchId,
            tableId: ctx.tableId ?? null,
            orderType: ctx.tableId ? 'dine_in' : 'takeaway',
          });
        }
      },

      addItem: (ctx, item) => {
        const state = get();
        if (
          state.restaurantId &&
          state.restaurantId !== ctx.restaurantId &&
          state.items.length > 0
        ) {
          set({
            pendingConflictItem: {
              targetSlug: ctx.restaurantSlug,
              branchId: ctx.branchId,
              tableId: ctx.tableId,
              item,
            },
          });
          return 'conflict';
        }

        const sig = buildItemSignature(item);
        const existing = state.items.find((i) => buildItemSignature(i) === sig);
        const nowIso = new Date().toISOString();

        let nextItems: CartItem[];
        if (existing) {
          const nextQty = existing.quantity + item.quantity;
          nextItems = state.items.map((i) =>
            i.id === existing.id
              ? {
                  ...i,
                  quantity: nextQty,
                  totalPrice: Number((i.unitTotalPrice * nextQty).toFixed(2)),
                }
              : i
          );
        } else {
          const newItem: CartItem = {
            ...item,
            id: `ci-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            addedAt: nowIso,
          };
          nextItems = [...state.items, newItem];
        }

        set({
          restaurantId: ctx.restaurantId,
          restaurantSlug: ctx.restaurantSlug,
          branchId: ctx.branchId,
          tableId: ctx.tableId ?? state.tableId,
          items: nextItems,
          updatedAt: Date.now(),
        });
        return 'added';
      },

      confirmReplaceCartWithPending: () => {
        const pending = get().pendingConflictItem;
        if (!pending) return;
        const newItem: CartItem = {
          ...pending.item,
          id: `ci-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          addedAt: new Date().toISOString(),
        };
        set({
          restaurantId: pending.item.restaurantId,
          restaurantSlug: pending.targetSlug,
          branchId: pending.branchId ?? null,
          tableId: pending.tableId ?? null,
          items: [newItem],
          appliedCoupon: null,
          appliedReward: null,
          pendingConflictItem: null,
          updatedAt: Date.now(),
        });
      },

      cancelReplaceCart: () => set({ pendingConflictItem: null }),

      updateItemQuantity: (itemId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(itemId);
          return;
        }
        set((state) => ({
          items: state.items.map((item) =>
            item.id === itemId
              ? {
                  ...item,
                  quantity,
                  totalPrice: Number((item.unitTotalPrice * quantity).toFixed(2)),
                }
              : item
          ),
          updatedAt: Date.now(),
        }));
      },

      updateCartItem: (itemId, updated) => {
        set((state) => ({
          items: state.items.map((item) =>
            item.id === itemId
              ? {
                  ...updated,
                  id: item.id,
                  addedAt: item.addedAt,
                }
              : item
          ),
          updatedAt: Date.now(),
        }));
      },

      removeItem: (itemId) =>
        set((state) => {
          const next = state.items.filter((i) => i.id !== itemId);
          return {
            items: next,
            appliedCoupon: next.length === 0 ? null : state.appliedCoupon,
            appliedReward: next.length === 0 ? null : state.appliedReward,
            updatedAt: Date.now(),
          };
        }),

      clearCart: () =>
        set({
          items: [],
          appliedCoupon: null,
          appliedReward: null,
          updatedAt: Date.now(),
        }),

      setAppliedCoupon: (appliedCoupon) => set({ appliedCoupon, updatedAt: Date.now() }),
      setAppliedReward: (appliedReward) => set({ appliedReward, updatedAt: Date.now() }),

      replaceValidatedItems: (validatedItems) =>
        set({ items: validatedItems, updatedAt: Date.now() }),

      purgeIfExpired: () => {
        const state = get();
        if (state.items.length > 0 && Date.now() - state.updatedAt > CART_EXPIRY_MS) {
          set({
            items: [],
            appliedCoupon: null,
            appliedReward: null,
            updatedAt: Date.now(),
          });
          return true;
        }
        return false;
      },
    }),
    {
      name: 'qrevo-cart',
      partialize: (state) => ({
        restaurantId: state.restaurantId,
        restaurantSlug: state.restaurantSlug,
        branchId: state.branchId,
        tableId: state.tableId,
        orderType: state.orderType,
        items: state.items,
        appliedCoupon: state.appliedCoupon,
        appliedReward: state.appliedReward,
        updatedAt: state.updatedAt,
      }),
    }
  )
);
