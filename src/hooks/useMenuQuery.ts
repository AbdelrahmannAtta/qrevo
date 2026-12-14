'use client';

import { useQuery } from '@tanstack/react-query';
import { menuService, productService } from '@/services';

export function useMenuQuery(restaurantId?: string) {
  return useQuery({
    queryKey: ['restaurant-menu', restaurantId],
    queryFn: () => menuService.getRestaurantMenu(restaurantId!),
    enabled: Boolean(restaurantId),
    staleTime: 1000 * 60 * 2,
  });
}

export function useProductQuery(restaurantId?: string, productId?: string) {
  return useQuery({
    queryKey: ['restaurant-product', restaurantId, productId],
    queryFn: () => productService.getProductById(restaurantId!, productId!),
    enabled: Boolean(restaurantId && productId),
  });
}
