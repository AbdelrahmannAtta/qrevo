'use client';

import type { Product, Restaurant } from '@/types';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  restaurant: Restaurant;
  onSelect: (product: Product) => void;
}

export function ProductGrid({
  products,
  restaurant,
  onSelect,
}: ProductGridProps) {
  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-9 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          restaurant={restaurant}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}
