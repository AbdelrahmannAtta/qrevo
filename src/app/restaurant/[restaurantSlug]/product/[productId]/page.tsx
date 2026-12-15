'use client';

import * as React from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, UtensilsCrossed } from 'lucide-react';
import { RestaurantShell } from '@/components/layout/RestaurantLayout';
import { useProductQuery } from '@/hooks/useMenuQuery';
import { useLanguageStore } from '@/store/useLanguageStore';
import { getDictionary } from '@/lib/i18n';
import { buildRestaurantUrl } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { ErrorState } from '@/components/ui/ErrorState';
import { Skeleton } from '@/components/ui/Skeleton';
import { ProductCustomization } from '@/components/product/ProductCustomization';

function ProductPageContent({
  restaurant,
  branch,
  table,
  sessionQuery,
}: Parameters<React.ComponentProps<typeof RestaurantShell>['children']>[0]) {
  const params = useParams<{ productId: string }>();
  const router = useRouter();
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);
  const BackIcon = locale === 'ar' ? ArrowRight : ArrowLeft;

  const { data: product, isLoading } = useProductQuery(
    restaurant.id,
    params?.productId
  );

  const menuUrl = buildRestaurantUrl(restaurant.slug, 'menu', sessionQuery);

  if (isLoading) {
    return (
      <div className="mx-auto max-w-2xl space-y-4">
        <Skeleton className="h-72 w-full rounded-3xl" />
        <Skeleton className="h-10 w-2/3" />
        <Skeleton className="h-32 w-full rounded-2xl" />
      </div>
    );
  }

  if (!product) {
    return (
      <ErrorState
        icon={<UtensilsCrossed className="h-7 w-7" />}
        title={dict.product.notFoundTitle}
        description={dict.product.notFoundDesc}
        secondaryAction={
          <Link href={menuUrl}>
            <Button>{dict.common.backToMenu}</Button>
          </Link>
        }
      />
    );
  }

  return (
    <div className="mx-auto min-w-0 max-w-2xl space-y-4">
      <Link
        href={menuUrl}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-text-muted)] hover:text-[var(--brand-text)]"
      >
        <BackIcon className="h-4 w-4" />
        <span>{dict.common.backToMenu}</span>
      </Link>

      <div className="min-w-0 rounded-3xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-4 shadow-sm sm:p-7">
        <ProductCustomization
          product={product}
          restaurant={restaurant}
          branchId={branch.id}
          tableId={table?.id}
          onSuccess={() => router.push(menuUrl)}
        />
      </div>
    </div>
  );
}

export default function ProductDetailsPage() {
  return (
    <React.Suspense fallback={<div className="min-h-dvh bg-[var(--brand-bg)]" />}>
      <RestaurantShell>
        {(ctx) => <ProductPageContent {...ctx} />}
      </RestaurantShell>
    </React.Suspense>
  );
}
