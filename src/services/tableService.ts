import { isBackendConnected } from '@/config/env';
import type { ServiceRequest, ServiceRequestType } from '@/types';
import { apiFetch, mockDelay } from './apiClient';

const COOLDOWN_SECONDS = 45;

export const tableService = {
  async sendServiceRequest(params: {
    restaurantId: string;
    branchId: string;
    tableId?: string;
    tableNumber?: string;
    type: ServiceRequestType;
    note?: string;
  }): Promise<ServiceRequest> {
    if (isBackendConnected()) {
      return apiFetch<ServiceRequest>('/table-service-requests', {
        method: 'POST',
        body: JSON.stringify(params),
      });
    }

    await mockDelay(250);
    const now = new Date();
    const cooldownUntil = new Date(now.getTime() + COOLDOWN_SECONDS * 1000);

    return {
      id: `sr-${Date.now()}`,
      restaurantId: params.restaurantId,
      branchId: params.branchId,
      tableId: params.tableId,
      tableNumber: params.tableNumber,
      type: params.type,
      note: params.note?.trim() || undefined,
      status: 'sent',
      createdAt: now.toISOString(),
      cooldownUntil: cooldownUntil.toISOString(),
    };
  },
};
