'use client';

import { create } from 'zustand';
import type { AppNotification } from '@/types';

interface NotificationState {
  notifications: AppNotification[];
  isOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  setNotifications: (items: AppNotification[]) => void;
  prependNotification: (item: AppNotification) => void;
  markAsRead: (id: string) => void;
  markAllRead: () => void;
}

export const useNotificationStore = create<NotificationState>((set) => ({
  notifications: [],
  isOpen: false,
  openDrawer: () => set({ isOpen: true }),
  closeDrawer: () => set({ isOpen: false }),
  setNotifications: (notifications) => set({ notifications }),
  prependNotification: (item) =>
    set((state) => ({
      notifications: [item, ...state.notifications.filter((n) => n.id !== item.id)],
    })),
  markAsRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, isRead: true } : n
      ),
    })),
  markAllRead: () =>
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, isRead: true })),
    })),
}));
