'use client';

import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { restaurantService } from '@/services';
import { useSessionStore } from '@/store/useSessionStore';
import { useCartStore } from '@/store/useCartStore';

export function useRestaurantEntry(params: {
  restaurantSlug: string;
  branchId?: string;
  tableId?: string;
  token?: string;
}) {
  const setEntryData = useSessionStore((s) => s.setEntryData);
  const bindSessionContext = useCartStore((s) => s.bindSessionContext);
  const purgeIfExpired = useCartStore((s) => s.purgeIfExpired);

  const query = useQuery({
    queryKey: [
      'restaurant-entry',
      params.restaurantSlug,
      params.branchId || '',
      params.tableId || '',
      params.token || '',
    ],
    queryFn: () => restaurantService.validateQrEntry(params),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });

  useEffect(() => {
    purgeIfExpired();
  }, [purgeIfExpired]);

  useEffect(() => {
    const res = query.data;
    if (res?.status === 'valid' && res.session && res.restaurant && res.branch) {
      setEntryData({
        session: res.session,
        restaurant: res.restaurant,
        branch: res.branch,
        table: res.table,
      });
      bindSessionContext({
        restaurantId: res.restaurant.id,
        restaurantSlug: res.restaurant.slug,
        branchId: res.branch.id,
        tableId: res.table?.id,
      });
    }
  }, [query.data, setEntryData, bindSessionContext]);

  return query;
}
