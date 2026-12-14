'use client';

import * as React from 'react';
import { SearchX, UtensilsCrossed } from 'lucide-react';
import type { Branch, Product, Restaurant, Table } from '@/types';
import { useMenuQuery } from '@/hooks/useMenuQuery';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useCartStore } from '@/store/useCartStore';
import { useToastStore } from '@/store/useToastStore';
import { getDictionary, tText } from '@/lib/i18n';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { ErrorState } from '@/components/ui/ErrorState';
import { MenuSkeletonGrid } from '@/components/ui/Skeleton';
import { RestaurantHeroInfo } from './RestaurantHeroInfo';
import { SearchBar } from './SearchBar';
import { CategoryNavigation } from './CategoryNavigation';
import { FeaturedProducts } from './FeaturedProducts';
import { OffersCarousel } from './OffersCarousel';
import { ProductGrid } from './ProductGrid';
import { ProductDetailsModal } from '@/components/product/ProductDetailsModal';

interface MenuPageViewProps {
  restaurant: Restaurant;
  branch: Branch;
  table: Table | null;
  sessionQuery: { branchId?: string; tableId?: string; token?: string };
}

const PAGE_SIZE = 6;

export function MenuPageView({
  restaurant,
  branch,
  table,
  sessionQuery,
}: MenuPageViewProps) {
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);
  const pushToast = useToastStore((s) => s.pushToast);
  const addItem = useCartStore((s) => s.addItem);

  const { data: menu, isLoading, isError, refetch } = useMenuQuery(restaurant.id);

  const [searchQuery, setSearchQuery] = React.useState('');
  const [activeCategoryId, setActiveCategoryId] = React.useState('all');
  const [visibleCount, setVisibleCount] = React.useState(PAGE_SIZE);
  const [modalProduct, setModalProduct] = React.useState<Product | null>(null);

  const handleSearchChange = (q: string) => {
    setSearchQuery(q);
    setVisibleCount(PAGE_SIZE);
  };

  const handleCategorySelect = (catId: string) => {
    setActiveCategoryId(catId);
    setVisibleCount(PAGE_SIZE);
  };

  const filteredProducts = React.useMemo(() => {
    if (!menu) return [];
    const q = searchQuery.trim().toLowerCase();

    return menu.products.filter((p) => {
      const matchesCat =
        activeCategoryId === 'all' || p.categoryId === activeCategoryId;
      if (!matchesCat) return false;
      if (!q) return true;

      const haystack = [
        p.name.ar,
        p.name.en,
        p.shortDescription.ar,
        p.shortDescription.en,
        ...p.ingredients.flatMap((i) => [i.ar, i.en]),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [menu, activeCategoryId, searchQuery]);

  const paginatedProducts = React.useMemo(
    () => filteredProducts.slice(0, visibleCount),
    [filteredProducts, visibleCount]
  );

  const handleQuickSelect = (product: Product) => {
    if (product.availability !== 'available') return;
    const hasOptions =
      product.variants.length > 0 || product.addonGroups.length > 0;
    if (hasOptions) {
      setModalProduct(product);
      return;
    }

    const effectivePrice = product.discountPrice ?? product.basePrice;
    const res = addItem(
      {
        restaurantId: restaurant.id,
        restaurantSlug: restaurant.slug,
        branchId: branch.id,
        tableId: table?.id,
      },
      {
        restaurantId: restaurant.id,
        productId: product.id,
        productName: product.name,
        productImage: product.imageUrl,
        unitBasePrice: effectivePrice,
        addons: [],
        unitTotalPrice: effectivePrice,
        quantity: 1,
        totalPrice: effectivePrice,
      }
    );

    if (res === 'added') {
      pushToast({
        type: 'success',
        title: dict.product.addedSuccess,
        description: tText(product.name, locale),
      });
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <RestaurantHeroInfo
          restaurant={restaurant}
          branch={branch}
          table={table}
        />
        <MenuSkeletonGrid />
      </div>
    );
  }

  if (isError || !menu) {
    return (
      <ErrorState
        title={dict.entry.networkErrorTitle}
        description={dict.entry.networkErrorDesc}
        onRetry={() => refetch()}
        retryLabel={dict.common.retry}
      />
    );
  }

  const isSearching = searchQuery.trim().length > 0;

  return (
    <div className="space-y-6">
      <RestaurantHeroInfo
        restaurant={restaurant}
        branch={branch}
        table={table}
      />

      <SearchBar
        value={searchQuery}
        onChange={handleSearchChange}
        resultsCount={isSearching ? filteredProducts.length : undefined}
      />

      <CategoryNavigation
        categories={menu.categories}
        activeCategoryId={activeCategoryId}
        onSelect={handleCategorySelect}
      />

      {!isSearching && activeCategoryId === 'all' && (
        <>
          <OffersCarousel
            offers={menu.offers}
            restaurant={restaurant}
            sessionQuery={sessionQuery}
          />
          <FeaturedProducts
            title={dict.menu.featuredTitle}
            products={menu.featuredProducts}
            restaurant={restaurant}
            sessionQuery={sessionQuery}
            onQuickSelect={handleQuickSelect}
          />
        </>
      )}

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-[var(--brand-text)]">
            {isSearching
              ? dict.menu.searchResults
              : activeCategoryId === 'all'
                ? dict.menu.bestsellersTitle
                : tText(
                    menu.categories.find((c) => c.id === activeCategoryId)?.name,
                    locale
                  )}
          </h2>
          <span className="text-xs font-mono-num text-[var(--brand-text-muted)]">
            {dict.menu.showingCount} {paginatedProducts.length} /{' '}
            {filteredProducts.length}
          </span>
        </div>

        {filteredProducts.length === 0 ? (
          <EmptyState
            icon={
              isSearching ? (
                <SearchX className="h-7 w-7" />
              ) : (
                <UtensilsCrossed className="h-7 w-7" />
              )
            }
            title={
              isSearching
                ? dict.menu.emptySearchTitle
                : dict.menu.emptyCategoryTitle
            }
            description={
              isSearching
                ? dict.menu.emptySearchDesc
                : dict.menu.emptyCategoryDesc
            }
            action={
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategoryId('all');
                }}
              >
                {isSearching
                  ? dict.menu.clearSearch
                  : dict.menu.allCategories}
              </Button>
            }
          />
        ) : (
          <>
            <ProductGrid
              products={paginatedProducts}
              restaurant={restaurant}
              sessionQuery={sessionQuery}
              onQuickSelect={handleQuickSelect}
            />

            {visibleCount < filteredProducts.length && (
              <div className="flex justify-center pt-2">
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                >
                  {dict.menu.loadMore}
                </Button>
              </div>
            )}
          </>
        )}
      </section>

      <ProductDetailsModal
        product={modalProduct}
        restaurant={restaurant}
        branchId={branch.id}
        tableId={table?.id}
        onClose={() => setModalProduct(null)}
      />
    </div>
  );
}
