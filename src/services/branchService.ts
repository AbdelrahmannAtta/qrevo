import { isBackendConnected } from '@/config/env';
import { MOCK_BRANCHES, MOCK_TABLES } from '@/data/mock/restaurants';
import type { Branch, Table } from '@/types';
import { apiFetch, mockDelay } from './apiClient';

export const branchService = {
  async getBranchesByRestaurant(restaurantId: string): Promise<Branch[]> {
    if (isBackendConnected()) {
      return apiFetch<Branch[]>(`/restaurants/${restaurantId}/branches`);
    }
    await mockDelay(120);
    return MOCK_BRANCHES.filter((b) => b.restaurantId === restaurantId);
  },

  async getBranchById(branchId: string): Promise<Branch | null> {
    if (isBackendConnected()) {
      return apiFetch<Branch | null>(`/branches/${branchId}`);
    }
    await mockDelay(100);
    return MOCK_BRANCHES.find((b) => b.id === branchId) ?? null;
  },

  async getTablesByBranch(branchId: string): Promise<Table[]> {
    if (isBackendConnected()) {
      return apiFetch<Table[]>(`/branches/${branchId}/tables`);
    }
    await mockDelay(100);
    return MOCK_TABLES.filter((t) => t.branchId === branchId);
  },
};
