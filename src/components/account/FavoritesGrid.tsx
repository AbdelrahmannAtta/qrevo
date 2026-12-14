'use client';

import * as React from 'react';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import type { Product, Restaurant } from '@/types';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useAuthStore } from '@/store/useAuthStore';
import { useMenuQuery } from '@/hooks/useMenuQuery';
import { getDictionary } from '@/lib/i18n';
import { buildRestaurantUrl } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { MenuSkeletonGrid } from '@/components/ui/Skeleton';
import { ProductGrid } from '@/components/menu/ProductGrid';
import { ProductDetailsModal } from '@/components/product/ProductDetailsModal';
const EMPTY_FAVORITES: string[] = [];
interface FavoritesGridProps {
  restaurant: Restaurant;
  branchId: string;
  tableId?: string;
  sessionQuery: { branchId?: string; tableId?: string; token?: string };
}

export function FavoritesGrid({
  restaurant,
  branchId,
  tableId,
  sessionQuery,
}: FavoritesGridProps) {
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);

  const favIds = useAuthStore(
    (s) => s.favoritesByRestaurant?.[restaurant.id] ?? EMPTY_FAVORITES
  );
  const { data: menu, isLoading } = useMenuQuery(restaurant.id);
  const [selectedProduct, setSelectedProduct] = React.useState<Product | null>(
    null
  );

  const favProducts = React.useMemo(
    () => (menu?.products || []).filter((p) => favIds.includes(p.id)),
    [menu?.products, favIds]
  );

  if (isLoading) return <MenuSkeletonGrid />;

  if (favProducts.length === 0) {
    return (
      <EmptyState
        icon={<Heart className="h-8 w-8" />}
        title={dict.account.noFavoritesTitle}
        description={dict.account.noFavoritesDesc}
        action={
          <Link href={buildRestaurantUrl(restaurant.slug, 'menu', sessionQuery)}>
            <Button>{dict.cart.browseMenu}</Button>
          </Link>
        }
      />
    );
  }

  return (
    <div className="space-y-4">
      <h1 className="text-xl sm:text-2xl font-extrabold">
        {dict.account.favoritesTitle}
      </h1>
      <ProductGrid
        products={favProducts}
        restaurant={restaurant}
        sessionQuery={sessionQuery}
        onQuickSelect={setSelectedProduct}
      />
      <ProductDetailsModal
        product={selectedProduct}
        restaurant={restaurant}
        branchId={branchId}
        tableId={tableId}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
