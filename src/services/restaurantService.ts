import { isBackendConnected } from '@/config/env';
import { MOCK_BRANCHES, MOCK_RESTAURANTS, MOCK_TABLES } from '@/data/mock/restaurants';
import type {
  QrEntryParams,
  QrSession,
  QrValidationResult,
  Restaurant,
} from '@/types';
import { apiFetch, mockDelay } from './apiClient';

export const restaurantService = {
  async listDemoRestaurants(): Promise<Restaurant[]> {
    if (isBackendConnected()) {
      return apiFetch<Restaurant[]>('/restaurants');
    }
    await mockDelay(120);
    return MOCK_RESTAURANTS;
  },

  async getRestaurantBySlug(slug: string): Promise<Restaurant | null> {
    if (isBackendConnected()) {
      return apiFetch<Restaurant | null>(`/restaurants/${encodeURIComponent(slug)}`);
    }
    await mockDelay(160);
    return MOCK_RESTAURANTS.find((r) => r.slug === slug) ?? null;
  },

  async validateQrEntry(params: QrEntryParams): Promise<QrValidationResult> {
    if (isBackendConnected()) {
      const qs = new URLSearchParams();
      if (params.branchId) qs.set('branch', params.branchId);
      if (params.tableId) qs.set('table', params.tableId);
      if (params.token) qs.set('token', params.token);
      return apiFetch<QrValidationResult>(
        `/restaurants/${encodeURIComponent(params.restaurantSlug)}/verify-entry?${qs.toString()}`
      );
    }

    await mockDelay(320);

    // Simulated network failure test flag
    if (params.token === 'simulate-network-error') {
      return {
        status: 'network_error',
        message: {
          ar: 'تعذر الاتصال بخادم التحقق.',
          en: 'Could not reach verification server.',
        },
      };
    }

    const restaurant = MOCK_RESTAURANTS.find(
      (r) => r.slug === params.restaurantSlug
    );
    if (!restaurant) {
      return {
        status: 'restaurant_not_found',
      };
    }

    if (
      restaurant.status === 'closed' ||
      restaurant.status === 'temporarily_closed'
    ) {
      return {
        status: 'restaurant_closed',
        restaurant,
        message: restaurant.statusMessage,
      };
    }

    // Validate invalid QR explicitly
    if (params.token && params.token.startsWith('invalid')) {
      return {
        status: 'invalid_qr',
        restaurant,
      };
    }

    const restaurantBranches = MOCK_BRANCHES.filter(
      (b) => b.restaurantId === restaurant.id
    );

    const branch = params.branchId
      ? restaurantBranches.find(
          (b) => b.id === params.branchId || b.slug === params.branchId
        )
      : restaurantBranches.find((b) => b.isActive);

    if (!branch || !branch.isActive) {
      return {
        status: 'branch_unavailable',
        restaurant,
        branch,
      };
    }

    let table = undefined;
    if (params.tableId) {
      table = MOCK_TABLES.find(
        (t) =>
          t.restaurantId === restaurant.id &&
          t.branchId === branch.id &&
          (t.id === params.tableId || t.number === params.tableId)
      );

      if (!table || !table.isActive) {
        return {
          status: 'table_not_found',
          restaurant,
          branch,
        };
      }

      if (params.token && params.token !== table.qrToken) {
        return {
          status: 'invalid_qr',
          restaurant,
          branch,
        };
      }
    }

    const now = new Date();
    const expires = new Date(now.getTime() + 1000 * 60 * 60 * 6);

    const session: QrSession = {
      sessionId: `sess-${restaurant.id}-${branch.id}-${table?.id || 'takeaway'}`,
      restaurantId: restaurant.id,
      restaurantSlug: restaurant.slug,
      branchId: branch.id,
      tableId: table?.id,
      tableNumber: table?.number,
      tableZone: table?.zone,
      qrToken: params.token || table?.qrToken,
      verifiedAt: now.toISOString(),
      expiresAt: expires.toISOString(),
    };

    return {
      status: 'valid',
      session,
      restaurant,
      branch,
      table,
    };
  },
};
