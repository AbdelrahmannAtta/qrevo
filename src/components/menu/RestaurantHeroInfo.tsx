'use client';

import Image from 'next/image';
import { Clock, MapPin, Phone, Star } from 'lucide-react';
import type { Branch, Restaurant, Table } from '@/types';
import { useLanguageStore } from '@/store/useLanguageStore';
import { getDictionary, tText } from '@/lib/i18n';
import { Badge } from '@/components/ui/Badge';

interface RestaurantHeroInfoProps {
  restaurant: Restaurant;
  branch: Branch;
  table: Table | null;
}

export function RestaurantHeroInfo({
  restaurant,
  branch,
  table,
}: RestaurantHeroInfoProps) {
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);

  const statusTone =
    restaurant.status === 'open'
      ? 'success'
      : restaurant.status === 'busy'
        ? 'warning'
        : 'error';

  const statusLabel =
    restaurant.status === 'open'
      ? dict.header.statusOpen
      : restaurant.status === 'busy'
        ? dict.header.statusBusy
        : restaurant.status === 'temporarily_closed'
          ? dict.header.statusTempClosed
          : dict.header.statusClosed;

  return (
    <section className="relative overflow-hidden rounded-3xl border border-[var(--brand-border)] bg-[var(--brand-surface)] shadow-sm">
      <div className="relative h-40 sm:h-52 w-full overflow-hidden">
        <Image
          src={restaurant.coverUrl}
          alt={tText(restaurant.name, locale)}
          fill
          preload
          sizes="(max-width: 768px) 100vw, 1200px"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
        <div className="absolute top-3 start-3 end-3 flex items-center justify-between gap-2">
          <Badge tone={statusTone} className="shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            {statusLabel}
          </Badge>
          {table && (
            <Badge
              tone="neutral"
              className="bg-white/95 text-[#1B1612] border-0 shadow-sm font-mono-num"
            >
              {dict.header.tableLabel} #{table.number} • {tText(table.zone, locale)}
            </Badge>
          )}
        </div>
        <div className="absolute bottom-3 start-4 end-4 flex items-end gap-3 text-white">
          <div className="relative h-14 w-14 sm:h-16 sm:w-16 shrink-0 overflow-hidden rounded-2xl border-2 border-white/90 shadow-md">
            <Image
              src={restaurant.logoUrl}
              alt={tText(restaurant.name, locale)}
              fill
              sizes="64px"
              className="object-cover"
            />
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="text-xl sm:text-2xl font-extrabold truncate">
              {tText(restaurant.name, locale)}
            </h1>
            <p className="text-xs sm:text-sm text-white/85 truncate">
              {tText(restaurant.cuisine, locale)}
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-1 rounded-xl bg-black/45 backdrop-blur-sm px-2.5 py-1 text-xs font-semibold">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span className="font-mono-num">{restaurant.rating}</span>
            <span className="text-white/75">({restaurant.reviewCount})</span>
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-5 space-y-3">
        <p className="text-xs sm:text-sm text-[var(--brand-text-muted)] leading-relaxed">
          {tText(restaurant.description, locale)}
        </p>

        {restaurant.statusMessage && (
          <div className="rounded-xl bg-[var(--brand-warning-soft)] px-3.5 py-2 text-xs font-medium text-[var(--brand-warning)]">
            {tText(restaurant.statusMessage, locale)}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 text-xs text-[var(--brand-text-muted)]">
          <div className="flex items-center gap-2 rounded-xl bg-[var(--brand-surface-soft)] px-3 py-2">
            <MapPin className="h-4 w-4 shrink-0 text-[var(--brand-primary)]" />
            <span className="truncate">
              {tText(branch.name, locale)} — {tText(branch.address, locale)}
            </span>
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-[var(--brand-surface-soft)] px-3 py-2">
            <Clock className="h-4 w-4 shrink-0 text-[var(--brand-primary)]" />
            <span className="truncate">{tText(branch.openingHours, locale)}</span>
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-[var(--brand-surface-soft)] px-3 py-2">
            <Phone className="h-4 w-4 shrink-0 text-[var(--brand-primary)]" />
            <span dir="ltr" className="font-mono-num truncate">
              {branch.phone}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
