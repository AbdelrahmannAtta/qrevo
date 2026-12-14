'use client';

import { useEffect } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { orderService } from '@/services';
import type { Order } from '@/types';

export function useOrderTracking(orderId: string) {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ['order', orderId],
    queryFn: () => orderService.getOrderById(orderId),
    enabled: Boolean(orderId),
  });

  useEffect(() => {
    if (!orderId) return;
    const unsubscribe = orderService.subscribeToOrderUpdates(
      orderId,
      (updated: Order) => {
        queryClient.setQueryData(['order', orderId], updated);
      }
    );
    return unsubscribe;
  }, [orderId, queryClient]);

  return query;
}

export function useOrderHistoryQuery(restaurantId?: string) {
  return useQuery({
    queryKey: ['orders-history', restaurantId || 'all'],
    queryFn: () => orderService.getOrderHistory(restaurantId),
  });
}
