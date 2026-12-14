'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Award,
  ClipboardList,
  Heart,
  ShoppingBag,
  User,
  UtensilsCrossed,
} from 'lucide-react';
import type { Restaurant } from '@/types';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useCartStore } from '@/store/useCartStore';
import { getDictionary } from '@/lib/i18n';
import { buildRestaurantUrl, cn, formatCurrency } from '@/lib/utils';

interface MobileBottomNavigationProps {
  restaurant: Restaurant;
  sessionQuery: { branchId?: string; tableId?: string; token?: string };
}

export function MobileBottomNavigation({
  restaurant,
  sessionQuery,
}: MobileBottomNavigationProps) {
  const pathname = usePathname();
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);

  const items = useCartStore((s) => s.items);
  const openDrawer = useCartStore((s) => s.openDrawer);
  const cartCount = items.reduce((acc, i) => acc + i.quantity, 0);
  const cartSubtotal = items.reduce((acc, i) => acc + i.totalPrice, 0);

  const isOrderOrCheckoutPage =
    pathname.includes('/checkout') ||
    pathname.includes('/cart') ||
    pathname.includes('/order/');

  const navItems = [
    {
      href: buildRestaurantUrl(restaurant.slug, 'menu', sessionQuery),
      match: `/restaurant/${restaurant.slug}/menu`,
      label: dict.nav.menu,
      icon: UtensilsCrossed,
    },
    ...(restaurant.loyaltyEnabled
      ? [
          {
            href: buildRestaurantUrl(restaurant.slug, 'loyalty', sessionQuery),
            match: `/restaurant/${restaurant.slug}/loyalty`,
            label: dict.nav.loyalty,
            icon: Award,
          },
        ]
      : [
          {
            href: buildRestaurantUrl(restaurant.slug, 'favorites', sessionQuery),
            match: `/restaurant/${restaurant.slug}/favorites`,
            label: dict.nav.favorites,
            icon: Heart,
          },
        ]),
    {
      href: buildRestaurantUrl(restaurant.slug, 'orders', sessionQuery),
      match: `/restaurant/${restaurant.slug}/orders`,
      label: dict.nav.orders,
      icon: ClipboardList,
    },
    {
      href: buildRestaurantUrl(restaurant.slug, 'profile', sessionQuery),
      match: `/restaurant/${restaurant.slug}/profile`,
      label: dict.nav.profile,
      icon: User,
    },
  ];

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-30 pointer-events-none">
      {cartCount > 0 && !isOrderOrCheckoutPage && (
        <div className="px-3 pb-2 pointer-events-auto">
          <button
            type="button"
            onClick={openDrawer}
            className="flex w-full items-center justify-between rounded-2xl bg-[var(--brand-primary)] px-4 py-3 text-[var(--brand-on-primary)] shadow-xl cursor-pointer active:scale-[0.99] transition-transform"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 min-w-7 items-center justify-center rounded-xl bg-white/20 px-2 text-xs font-extrabold font-mono-num">
                {cartCount}
              </span>
              <span className="text-sm font-bold">{dict.cart.viewCart}</span>
            </div>
            <span className="text-sm font-extrabold font-mono-num">
              {formatCurrency(cartSubtotal, restaurant.currencySymbol, locale)}
            </span>
          </button>
        </div>
      )}

      <nav
        aria-label="Mobile Bottom Navigation"
        className="pointer-events-auto border-t border-[var(--brand-border)] bg-[var(--brand-surface)]/95 backdrop-blur-md pb-safe"
      >
        <div className="grid grid-cols-4 px-2 pt-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.match;
            return (
              <Link
                key={item.match}
                href={item.href}
                className={cn(
                  'flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl text-[11px] font-semibold transition-colors',
                  active
                    ? 'text-[var(--brand-primary)]'
                    : 'text-[var(--brand-text-muted)]'
                )}
              >
                <Icon className="h-5 w-5" />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export function DesktopFloatingCartButton({
  restaurant,
}: {
  restaurant: Restaurant;
}) {
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);
  const items = useCartStore((s) => s.items);
  const openDrawer = useCartStore((s) => s.openDrawer);
  const pathname = usePathname();

  const cartCount = items.reduce((acc, i) => acc + i.quantity, 0);
  const cartSubtotal = items.reduce((acc, i) => acc + i.totalPrice, 0);

  if (
    cartCount === 0 ||
    pathname.includes('/checkout') ||
    pathname.includes('/cart') ||
    pathname.includes('/order/')
  ) {
    return null;
  }

  return (
    <div className="hidden md:block fixed bottom-6 end-6 z-30">
      <button
        type="button"
        onClick={openDrawer}
        className="flex items-center gap-3 rounded-2xl bg-[var(--brand-primary)] px-5 py-3.5 text-[var(--brand-on-primary)] shadow-2xl hover:bg-[var(--brand-primary-hover)] transition-all cursor-pointer"
      >
        <ShoppingBag className="h-5 w-5" />
        <span className="text-sm font-bold">
          {dict.cart.viewCart} ({cartCount})
        </span>
        <span className="rounded-xl bg-white/20 px-2.5 py-1 text-xs font-extrabold font-mono-num">
          {formatCurrency(cartSubtotal, restaurant.currencySymbol, locale)}
        </span>
      </button>
    </div>
  );
}
