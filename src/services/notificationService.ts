import { isBackendConnected } from '@/config/env';
import type { AppNotification } from '@/types';
import { apiFetch, mockDelay } from './apiClient';
import { readMockState, writeMockState } from './mockState';

export const notificationService = {
  async getNotifications(restaurantId: string): Promise<AppNotification[]> {
    if (isBackendConnected()) {
      return apiFetch<AppNotification[]>(
        `/restaurants/${restaurantId}/notifications`
      );
    }
    await mockDelay(120);
    const state = readMockState();
    return state.notifications
      .filter((n) => n.restaurantId === restaurantId)
      .sort(
        (a, b) =>
          new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      );
  },

  async markAllAsRead(restaurantId: string): Promise<void> {
    if (isBackendConnected()) {
      await apiFetch(`/restaurants/${restaurantId}/notifications/read-all`, {
        method: 'POST',
      });
      return;
    }
    const state = readMockState();
    writeMockState({
      ...state,
      notifications: state.notifications.map((n) =>
        n.restaurantId === restaurantId ? { ...n, isRead: true } : n
      ),
    });
  },
};
