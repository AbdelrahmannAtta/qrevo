'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Bell,
  BellRing,
  ShoppingBag,
  User,
} from 'lucide-react';
import type { Branch, Restaurant, Table } from '@/types';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useCartStore } from '@/store/useCartStore';
import { useNotificationStore } from '@/store/useNotificationStore';
import { getDictionary, tText } from '@/lib/i18n';
import { buildRestaurantUrl, cn } from '@/lib/utils';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeSwitcher } from './ThemeSwitcher';

interface CustomerHeaderProps {
  restaurant: Restaurant;
  branch: Branch;
  table: Table | null;
  sessionQuery: { branchId?: string; tableId?: string; token?: string };
  onOpenServices: () => void;
}

export function CustomerHeader({
  restaurant,
  branch,
  table,
  sessionQuery,
  onOpenServices,
}: CustomerHeaderProps) {
  const pathname = usePathname();
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);

  const openCart = useCartStore((s) => s.openDrawer);
  const cartItems = useCartStore((s) => s.items);
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const openNotifications = useNotificationStore((s) => s.openDrawer);
  const notifications = useNotificationStore((s) => s.notifications);
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const statusColor =
    restaurant.status === 'open'
      ? 'bg-[var(--brand-success)]'
      : restaurant.status === 'busy'
        ? 'bg-[var(--brand-warning)]'
        : 'bg-[var(--brand-error)]';

  const navLinks = [
    {
      href: buildRestaurantUrl(restaurant.slug, 'menu', sessionQuery),
      match: `/restaurant/${restaurant.slug}/menu`,
      label: dict.nav.menu,
    },
    ...(restaurant.loyaltyEnabled
      ? [
          {
            href: buildRestaurantUrl(restaurant.slug, 'loyalty', sessionQuery),
            match: `/restaurant/${restaurant.slug}/loyalty`,
            label: dict.nav.loyalty,
          },
          {
            href: buildRestaurantUrl(restaurant.slug, 'rewards', sessionQuery),
            match: `/restaurant/${restaurant.slug}/rewards`,
            label: dict.nav.rewards,
          },
        ]
      : []),
    {
      href: buildRestaurantUrl(restaurant.slug, 'orders', sessionQuery),
      match: `/restaurant/${restaurant.slug}/orders`,
      label: dict.nav.orders,
    },
    {
      href: buildRestaurantUrl(restaurant.slug, 'favorites', sessionQuery),
      match: `/restaurant/${restaurant.slug}/favorites`,
      label: dict.nav.favorites,
    },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--brand-border)] bg-[var(--brand-surface)]/95 backdrop-blur-md pt-safe">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:px-6">
        <Link
          href={buildRestaurantUrl(restaurant.slug, 'menu', sessionQuery)}
          className="flex items-center gap-2.5 min-w-0"
        >
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-[var(--brand-border)]">
            <Image
              src={restaurant.logoUrl}
              alt={tText(restaurant.name, locale)}
              fill
              sizes="40px"
              className="object-cover"
            />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-sm sm:text-base font-extrabold truncate">
                {tText(restaurant.name, locale)}
              </span>
              <span
                className={cn('h-2 w-2 shrink-0 rounded-full', statusColor)}
                title={dict.header.statusOpen}
              />
            </div>
            <p className="text-[11px] text-[var(--brand-text-muted)] truncate">
              {tText(branch.name, locale)}
              {table && (
                <span className="font-mono-num font-bold text-[var(--brand-primary)]">
                  {' '}
                  • {dict.header.tableLabel} #{table.number}
                </span>
              )}
            </p>
          </div>
        </Link>

        {/* Desktop & Tablet Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-1"
        >
          {navLinks.map((link) => {
            const active = pathname === link.match;
            return (
              <Link
                key={link.match}
                href={link.href}
                className={cn(
                  'rounded-xl px-3 py-2 text-xs lg:text-sm font-semibold transition-colors whitespace-nowrap',
                  active
                    ? 'bg-[var(--brand-primary-soft)] text-[var(--brand-primary)]'
                    : 'text-[var(--brand-text-muted)] hover:bg-[var(--brand-surface-soft)] hover:text-[var(--brand-text)]'
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onOpenServices}
            aria-label={dict.header.serviceBell}
            title={dict.header.serviceBell}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--brand-border)] bg-[var(--brand-surface)] text-[var(--brand-text)] hover:bg-[var(--brand-surface-soft)] cursor-pointer"
          >
            <BellRing className="h-4 w-4 text-[var(--brand-primary)]" />
          </button>

          <button
            type="button"
            onClick={openNotifications}
            aria-label={dict.header.notifications}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--brand-border)] bg-[var(--brand-surface)] text-[var(--brand-text)] hover:bg-[var(--brand-surface-soft)] cursor-pointer"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -end-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--brand-primary)] px-1 text-[10px] font-bold font-mono-num text-white">
                {unreadCount}
              </span>
            )}
          </button>

          <ThemeSwitcher />
          <LanguageSwitcher className="hidden xs:inline-flex" />

          <Link
            href={buildRestaurantUrl(restaurant.slug, 'profile', sessionQuery)}
            aria-label={dict.header.account}
            className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--brand-border)] bg-[var(--brand-surface)] text-[var(--brand-text)] hover:bg-[var(--brand-surface-soft)]"
          >
            <User className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={openCart}
            aria-label={dict.header.cart}
            className="relative inline-flex h-10 items-center gap-1.5 rounded-xl bg-[var(--brand-primary)] px-3 text-xs font-bold text-[var(--brand-on-primary)] hover:bg-[var(--brand-primary-hover)] shadow-xs cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="font-mono-num">{cartCount}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
