'use client';

import * as React from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import { useRestaurantEntry } from '@/hooks/useRestaurantEntry';
import type { Branch, Restaurant, Table } from '@/types';
import { RestaurantThemeProvider } from './RestaurantThemeProvider';
import { CustomerHeader } from './CustomerHeader';
import {
  DesktopFloatingCartButton,
  MobileBottomNavigation,
} from './MobileBottomNavigation';
import { RestaurantFooter } from './RestaurantFooter';
import { QrEntryScreen } from '@/components/entry/QrEntryScreen';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { CartConflictModal } from '@/components/cart/CartConflictModal';
import { NotificationsDrawer } from '@/components/account/NotificationsDrawer';
import { TableActionsSheet } from '@/components/services/TableActionsSheet';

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

  const [isServicesOpen, setIsServicesOpen] = React.useState(false);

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
      <CustomerHeader
        restaurant={data.restaurant}
        branch={data.branch}
        table={data.table ?? null}
        sessionQuery={sessionQuery}
        onOpenServices={() => setIsServicesOpen(true)}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6 py-5 sm:py-7 pb-32 md:pb-12">
        {children({
          restaurant: data.restaurant,
          branch: data.branch,
          table: data.table ?? null,
          qrToken: data.session?.qrToken,
          sessionId: data.session?.sessionId,
          sessionQuery,
        })}
      </main>

      <RestaurantFooter restaurant={data.restaurant} branch={data.branch} />

      <MobileBottomNavigation
        restaurant={data.restaurant}
        sessionQuery={sessionQuery}
      />
      <DesktopFloatingCartButton restaurant={data.restaurant} />

      <CartDrawer
        restaurant={data.restaurant}
        branchId={data.branch.id}
        tableId={data.table?.id}
        sessionQuery={sessionQuery}
      />
      <CartConflictModal />
      <NotificationsDrawer
        restaurant={data.restaurant}
        sessionQuery={sessionQuery}
      />
      <TableActionsSheet
        isOpen={isServicesOpen}
        onClose={() => setIsServicesOpen(false)}
        restaurant={data.restaurant}
        branch={data.branch}
        table={data.table ?? null}
      />
    </RestaurantThemeProvider>
  );
}
