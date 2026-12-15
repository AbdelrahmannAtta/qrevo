'use client';

import Image from 'next/image';
import { Utensils } from 'lucide-react';
import type { Restaurant, Table } from '@/types';
import { useLanguageStore } from '@/store/useLanguageStore';
import { tText } from '@/lib/i18n';
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher';
import { ThemeSwitcher } from '@/components/layout/ThemeSwitcher';

interface RestaurantHeroInfoProps {
  restaurant: Restaurant;
  table: Table | null;
}

export function RestaurantHeroInfo({ restaurant, table }: RestaurantHeroInfoProps) {
  const locale = useLanguageStore((s) => s.locale);

  return (
    <header className="space-y-3 sm:space-y-4">
      <div className="relative h-[22rem] overflow-hidden rounded-xl border border-white/10 bg-[var(--brand-surface-soft)] sm:h-[28rem]">
        <Image
          src={restaurant.coverUrl}
          alt={tText(restaurant.name, locale)}
          fill
          preload
          sizes="(max-width: 768px) 100vw, 1280px"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-black/45" />
        <div className="absolute inset-x-3 top-3 grid grid-cols-[1fr_auto_1fr] items-start gap-2 sm:inset-x-5 sm:top-5">
          <div className="flex items-center gap-1.5">
            <ThemeSwitcher className="!h-9 !w-9 !border-white/20 !bg-black/40 !text-white backdrop-blur-md hover:!bg-black/65" />
            <LanguageSwitcher className="!min-h-9 !border-white/20 !bg-black/40 !px-2 !text-white backdrop-blur-md hover:!bg-black/65" />
          </div>
          <div className="flex min-w-0 flex-col items-center text-center text-white">
            <div className="relative h-10 w-10 overflow-hidden rounded-full border border-[var(--brand-primary)]/80 shadow-lg sm:h-12 sm:w-12">
            <Image
              src={restaurant.logoUrl}
              alt={tText(restaurant.name, locale)}
              fill
              sizes="48px"
              className="object-cover"
            />
          </div>
            <span className="mt-1 max-w-32 truncate text-[10px] font-bold uppercase tracking-[0.12em] sm:text-xs">
              {tText(restaurant.name, locale)}
            </span>
          </div>
          <div className="justify-self-end">
            {table && (
              <span className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-white/20 bg-black/40 px-2.5 text-[10px] font-medium text-white backdrop-blur-md sm:px-3 sm:text-xs">
                <Utensils className="h-3.5 w-3.5 text-[var(--brand-primary)]" />
                {locale === 'ar' ? 'طاولة' : 'Table'} {table.number}
              </span>
            )}
          </div>
        </div>
        <div className="absolute inset-x-4 bottom-5 text-white sm:inset-x-7 sm:bottom-8">
          <p className="text-xs font-medium text-white/75 sm:text-sm">
            {locale === 'ar' ? 'أهلًا بكم في' : 'Welcome to'}
          </p>
          <h1 className="mt-0.5 text-3xl font-extrabold leading-tight sm:text-5xl">
            {tText(restaurant.name, locale)}
          </h1>
          <p className="mt-1 max-w-xl text-xs text-white/75 sm:text-sm">
            {tText(restaurant.tagline, locale)}
          </p>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-2 px-1 sm:flex-row sm:items-start">
        <p className="max-w-3xl text-xs leading-5 text-[var(--brand-text-muted)] sm:text-sm sm:leading-6">
          {tText(restaurant.description, locale)}
        </p>
        {restaurant.statusMessage && (
          <p className="text-[11px] text-[var(--brand-text-subtle)] sm:max-w-xs sm:text-end">
            {tText(restaurant.statusMessage, locale)}
          </p>
        )}
      </div>
    </header>
  );
}
