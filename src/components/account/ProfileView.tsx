'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Award,
  ClipboardList,
  Heart,
  LogOut,
  Save,
  User,
} from 'lucide-react';
import { customerService } from '@/services';
import type { Restaurant } from '@/types';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useAuthStore } from '@/store/useAuthStore';
import { useToastStore } from '@/store/useToastStore';
import { getDictionary } from '@/lib/i18n';
import { buildRestaurantUrl } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { AuthPanel } from './AuthPanel';

interface ProfileViewProps {
  restaurant: Restaurant;
  sessionQuery: { branchId?: string; tableId?: string; token?: string };
}

export function ProfileView({ restaurant, sessionQuery }: ProfileViewProps) {
  const authSession = useAuthStore((s) => s.session);

  if (!authSession?.isAuthenticated) {
    return <AuthPanel restaurant={restaurant} sessionQuery={sessionQuery} />;
  }

  return (
    <AuthenticatedProfileView
      key={authSession.customer.id}
      customer={authSession.customer}
      restaurant={restaurant}
      sessionQuery={sessionQuery}
    />
  );
}

function AuthenticatedProfileView({
  customer,
  restaurant,
  sessionQuery,
}: {
  customer: NonNullable<ReturnType<typeof useAuthStore.getState>['session']>['customer'];
  restaurant: Restaurant;
  sessionQuery: { branchId?: string; tableId?: string; token?: string };
}) {
  const { locale, setLocale } = useLanguageStore();
  const dict = getDictionary(locale);
  const pushToast = useToastStore((s) => s.pushToast);

  const updateCustomer = useAuthStore((s) => s.updateCustomer);
  const logout = useAuthStore((s) => s.logout);

  const [fullName, setFullName] = React.useState(customer.fullName);
  const [email, setEmail] = React.useState(customer.email || '');
  const [isSaving, setIsSaving] = React.useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const updated = await customerService.updateProfile(customer, {
        fullName: fullName.trim() || customer.fullName,
        email: email.trim() || undefined,
        preferredLanguage: locale,
      });
      updateCustomer(updated);
      pushToast({
        type: 'success',
        title: dict.account.profileUpdated,
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--brand-primary-soft)] text-[var(--brand-primary)]">
            <User className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold">
              {customer.fullName}
            </h1>
            <p dir="ltr" className="text-xs sm:text-sm font-mono-num text-[var(--brand-text-muted)]">
              {customer.phone}
            </p>
          </div>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={logout}
          className="text-[var(--brand-error)]"
        >
          <LogOut className="h-4 w-4" />
          {dict.account.logout}
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Link
          href={buildRestaurantUrl(restaurant.slug, 'orders', sessionQuery)}
          className="flex items-center gap-3 rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-4 hover:border-[var(--brand-primary)] transition-colors"
        >
          <ClipboardList className="h-5 w-5 text-[var(--brand-primary)]" />
          <span className="text-sm font-bold">{dict.account.orderHistory}</span>
        </Link>
        <Link
          href={buildRestaurantUrl(restaurant.slug, 'favorites', sessionQuery)}
          className="flex items-center gap-3 rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-4 hover:border-[var(--brand-primary)] transition-colors"
        >
          <Heart className="h-5 w-5 text-red-500" />
          <span className="text-sm font-bold">{dict.account.favoritesTitle}</span>
        </Link>
        {restaurant.loyaltyEnabled && (
          <Link
            href={buildRestaurantUrl(restaurant.slug, 'loyalty', sessionQuery)}
            className="flex items-center gap-3 rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-4 hover:border-[var(--brand-primary)] transition-colors"
          >
            <Award className="h-5 w-5 text-[var(--brand-accent)]" />
            <span className="text-sm font-bold">{dict.loyalty.title}</span>
          </Link>
        )}
      </div>

      <form
        onSubmit={handleSave}
        className="rounded-3xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-5 sm:p-6 space-y-4 shadow-xs"
      >
        <h2 className="text-base font-bold">{dict.account.profileTitle}</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label={dict.account.nameLabel}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
          <Input
            label={dict.account.phoneLabel}
            value={customer.phone}
            disabled
            dir="ltr"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label={dict.account.emailLabel}
            type="email"
            dir="ltr"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Select
            label={dict.account.preferredLanguage}
            value={locale}
            onChange={(e) => setLocale(e.target.value as 'ar' | 'en')}
            options={[
              { value: 'ar', label: dict.common.arabic },
              { value: 'en', label: dict.common.english },
            ]}
          />
        </div>

        <Button type="submit" isLoading={isSaving}>
          <Save className="h-4 w-4" />
          {dict.account.editProfile}
        </Button>
      </form>
    </div>
  );
}
