'use client';

import * as React from 'react';
import { RestaurantShell } from '@/components/layout/RestaurantLayout';
import { ProfileView } from '@/components/account/ProfileView';

export default function ProfilePage() {
  return (
    <React.Suspense fallback={<div className="min-h-dvh bg-[var(--brand-bg)]" />}>
      <RestaurantShell>
        {({ restaurant, sessionQuery }) => (
          <ProfileView restaurant={restaurant} sessionQuery={sessionQuery} />
        )}
      </RestaurantShell>
    </React.Suspense>
  );
}
