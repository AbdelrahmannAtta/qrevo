'use client';

import * as React from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import { useRestaurantEntry } from '@/hooks/useRestaurantEntry';
import type { Branch, Restaurant, Table } from '@/types';
import { RestaurantThemeProvider } from './RestaurantThemeProvider';
import { QrEntryScreen } from '@/components/entry/QrEntryScreen';

export interface RestaurantContextValue {
  restaurant: Restaurant;
  branch: Branch;
  table: Table | null;
  qrToken?: string;
  sessionId?: string;
  sessionQuery: { branchId?: string; tableId?: string; token?: string };
}

export function RestaurantShell({
  children,
}: {
  children: (ctx: RestaurantContextValue) => React.ReactNode;
}) {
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

  if (
    isLoading ||
    isError ||
    !data ||
    data.status !== 'valid' ||
    !data.restaurant ||
    !data.branch
  ) {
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
        autoRedirect={false}
      />
    );
  }

  const sessionQuery = {
    branchId: data.branch.id,
    tableId: data.table?.id,
    token: data.session?.qrToken,
  };

  return (
    <RestaurantThemeProvider theme={data.restaurant.theme}>
      <main className="mx-auto w-full min-w-0 max-w-7xl flex-1 overflow-x-clip px-4 pb-12 pt-4 sm:px-6 sm:pt-7">
        {children({
          restaurant: data.restaurant,
          branch: data.branch,
          table: data.table ?? null,
          qrToken: data.session?.qrToken,
          sessionId: data.session?.sessionId,
          sessionQuery,
        })}
      </main>
    </RestaurantThemeProvider>
  );
}
