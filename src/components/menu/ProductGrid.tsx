'use client';

import type { Product, Restaurant } from '@/types';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  restaurant: Restaurant;
  sessionQuery: { branchId?: string; tableId?: string; token?: string };
  onQuickSelect: (product: Product) => void;
}

export function ProductGrid({
  products,
  restaurant,
  sessionQuery,
  onQuickSelect,
}: ProductGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          restaurant={restaurant}
          sessionQuery={sessionQuery}
          onQuickSelect={onQuickSelect}
        />
      ))}
    </div>
  );
}
