'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  Branch,
  QrSession,
  Restaurant,
  ServiceRequest,
  ServiceRequestType,
  Table,
} from '@/types';

interface SessionState {
  session: QrSession | null;
  restaurant: Restaurant | null;
  branch: Branch | null;
  table: Table | null;
  serviceRequests: ServiceRequest[];
  cooldowns: Partial<Record<ServiceRequestType, number>>;
  setEntryData: (payload: {
    session: QrSession;
    restaurant: Restaurant;
    branch: Branch;
    table?: Table;
  }) => void;
  clearSession: () => void;
  recordServiceRequest: (req: ServiceRequest) => void;
  getRemainingCooldownSeconds: (type: ServiceRequestType) => number;
}

export const useSessionStore = create<SessionState>()(
  persist(
    (set, get) => ({
      session: null,
      restaurant: null,
      branch: null,
      table: null,
      serviceRequests: [],
      cooldowns: {},
      setEntryData: ({ session, restaurant, branch, table }) =>
        set({
          session,
          restaurant,
          branch,
          table: table ?? null,
        }),
      clearSession: () =>
        set({
          session: null,
          restaurant: null,
          branch: null,
          table: null,
        }),
      recordServiceRequest: (req) =>
        set((state) => ({
          serviceRequests: [req, ...state.serviceRequests].slice(0, 20),
          cooldowns: {
            ...state.cooldowns,
            [req.type]: new Date(req.cooldownUntil).getTime(),
          },
        })),
      getRemainingCooldownSeconds: (type) => {
        const until = get().cooldowns[type];
        if (!until) return 0;
        const diff = Math.ceil((until - Date.now()) / 1000);
        return diff > 0 ? diff : 0;
      },
    }),
    {
      name: 'qrevo-qr-session',
      partialize: (state) => ({
        session: state.session,
        restaurant: state.restaurant,
        branch: state.branch,
        table: state.table,
        cooldowns: state.cooldowns,
      }),
    }
  )
);
