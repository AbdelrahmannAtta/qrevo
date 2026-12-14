'use client';

import * as React from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import { useRestaurantEntry } from '@/hooks/useRestaurantEntry';
import { QrEntryScreen } from '@/components/entry/QrEntryScreen';

function EntryInner() {
  const params = useParams<{ restaurantSlug: string }>();
  const searchParams = useSearchParams();

  const restaurantSlug = params?.restaurantSlug || '';
  const branchId = searchParams.get('branch') || undefined;
  const tableId = searchParams.get('table') || undefined;
  const token = searchParams.get('token') || undefined;

  const { data, isLoading, isError, refetch } = useRestaurantEntry({
    restaurantSlug,
    branchId,
    tableId,
    token,
  });

  return (
    <QrEntryScreen
      restaurantSlug={restaurantSlug}
      branchId={branchId}
      tableId={tableId}
      token={token}
      isLoading={isLoading}
      isError={isError}
      result={data}
      onRetry={() => refetch()}
      autoRedirect
    />
  );
}

export default function RestaurantEntryPage() {
  return (
    <React.Suspense fallback={<div className="min-h-dvh bg-[var(--brand-bg)]" />}>
      <EntryInner />
    </React.Suspense>
  );
}
