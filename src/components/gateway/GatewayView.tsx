'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  QrCode,
  ShieldAlert,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import { restaurantService } from '@/services';
import { MOCK_BRANCHES, MOCK_TABLES } from '@/data/mock/restaurants';
import { useLanguageStore } from '@/store/useLanguageStore';
import { getDictionary, tText } from '@/lib/i18n';
import { buildRestaurantUrl } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher';
import { ThemeSwitcher } from '@/components/layout/ThemeSwitcher';
import { RestaurantThemeProvider } from '@/components/layout/RestaurantThemeProvider';

export function GatewayView() {
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);
  const ArrowIcon = locale === 'ar' ? ArrowLeft : ArrowRight;

  const { data: restaurants = [] } = useQuery({
    queryKey: ['demo-restaurants'],
    queryFn: () => restaurantService.listDemoRestaurants(),
  });

  const activeRestaurants = restaurants.filter(
    (r) => r.status === 'open' || r.status === 'busy'
  );

  const errorTests = [
    {
      label: dict.gateway.testInvalidQr,
      href: '/restaurant/saffron-house?branch=zamalek&table=t-04&token=invalid-token-99',
    },
    {
      label: dict.gateway.testRestaurantClosed,
      href: '/restaurant/velvet-bistro?branch=downtown&table=t-01&token=qr-vb-dt-01',
    },
    {
      label: dict.gateway.testBranchUnavailable,
      href: '/restaurant/saffron-house?branch=maadi-closed',
    },
    {
      label: dict.gateway.testTableNotFound,
      href: '/restaurant/saffron-house?branch=zamalek&table=t-999',
    },
    {
      label: dict.gateway.testNotFound,
      href: '/restaurant/unknown-brand',
    },
  ];

  return (
    <RestaurantThemeProvider>
      <header className="sticky top-0 z-30 border-b border-[var(--brand-border)] bg-[var(--brand-surface)]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--brand-primary)] text-white shadow-xs">
              <QrCode className="h-5 w-5" />
            </div>
            <div>
              <span className="text-base font-extrabold tracking-tight">
                {dict.brand.platformName}
              </span>
              <p className="hidden sm:block text-[11px] text-[var(--brand-text-muted)]">
                {dict.brand.platformTagline}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ThemeSwitcher />
            <LanguageSwitcher />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6 py-8 sm:py-12 space-y-10">
        {/* Hero */}
        <section className="rounded-3xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-6 sm:p-10 shadow-sm space-y-5">
          <Badge tone="primary">
            <Sparkles className="h-3.5 w-3.5" />
            {dict.gateway.demoBadge}
          </Badge>

          <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight max-w-3xl">
            {dict.gateway.heroTitle}
          </h1>

          <p className="text-sm sm:text-base text-[var(--brand-text-muted)] max-w-2xl leading-relaxed">
            {dict.gateway.heroSubtitle}
          </p>

          <p className="rounded-2xl bg-[var(--brand-surface-soft)] px-4 py-3 text-xs text-[var(--brand-text-muted)] border border-[var(--brand-border)]">
            {dict.gateway.mockNotice}
          </p>
        </section>

        {/* Active Restaurant QR Experiences */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-extrabold">
            {dict.gateway.selectExperience}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {activeRestaurants.map((rest) => {
              const branch = MOCK_BRANCHES.find(
                (b) => b.restaurantId === rest.id && b.isActive
              );
              const tables = MOCK_TABLES.filter(
                (t) => t.restaurantId === rest.id && t.branchId === branch?.id
              );
              const primaryTable = tables[0];

              return (
                <article
                  key={rest.id}
                  className="flex flex-col overflow-hidden rounded-3xl border border-[var(--brand-border)] bg-[var(--brand-surface)] shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="relative h-44 w-full bg-[var(--brand-surface-soft)]">
                    <Image
                      src={rest.coverUrl}
                      alt={tText(rest.name, locale)}
                      fill
                      sizes="(max-width: 768px) 100vw, 560px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
                    <div className="absolute top-3 start-3 flex items-center gap-2">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold text-white shadow-sm"
                        style={{ backgroundColor: rest.theme.primary }}
                      >
                        <span className="h-2 w-2 rounded-full bg-white" />
                        {rest.status === 'open'
                          ? dict.header.statusOpen
                          : dict.header.statusBusy}
                      </span>
                    </div>
                    <div className="absolute bottom-3 start-4 end-4 text-white">
                      <h3 className="text-xl font-extrabold">
                        {tText(rest.name, locale)}
                      </h3>
                      <p className="text-xs text-white/85">
                        {tText(rest.cuisine, locale)}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5 gap-4">
                    <p className="text-xs sm:text-sm text-[var(--brand-text-muted)] leading-relaxed">
                      {tText(rest.description, locale)}
                    </p>

                    <div className="space-y-2.5">
                      <p className="text-xs font-bold text-[var(--brand-text)]">
                        {branch ? tText(branch.name, locale) : ''} •{' '}
                        {dict.gateway.enterTable}:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {tables.map((tbl) => (
                          <Link
                            key={tbl.id}
                            href={buildRestaurantUrl(rest.slug, '', {
                              branchId: branch?.id,
                              tableId: tbl.id,
                              token: tbl.qrToken,
                            })}
                          >
                            <Button
                              size="sm"
                              variant="outline"
                              style={{
                                borderColor: rest.theme.primary,
                                color: rest.theme.primary,
                              }}
                            >
                              <UtensilsCrossed className="h-3.5 w-3.5" />
                              <span className="font-mono-num">
                                {dict.gateway.tableBadge} #{tbl.number}
                              </span>
                            </Button>
                          </Link>
                        ))}
                      </div>
                    </div>

                    {primaryTable && branch && (
                      <Link
                        href={buildRestaurantUrl(rest.slug, '', {
                          branchId: branch.id,
                          tableId: primaryTable.id,
                          token: primaryTable.qrToken,
                        })}
                      >
                        <Button
                          fullWidth
                          size="lg"
                          style={{
                            backgroundColor: rest.theme.primary,
                            color: rest.theme.onPrimary,
                          }}
                        >
                          <QrCode className="h-4 w-4" />
                          <span>{dict.gateway.scanOrLaunch}</span>
                          <ArrowIcon className="h-4 w-4" />
                        </Button>
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Edge Case & Error Testing */}
        <section className="rounded-3xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-6 space-y-4">
          <div className="flex items-start gap-3">
            <div className="rounded-2xl bg-[var(--brand-warning-soft)] p-2.5 text-[var(--brand-warning)]">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold">
                {dict.gateway.errorScenariosTitle}
              </h2>
              <p className="text-xs sm:text-sm text-[var(--brand-text-muted)]">
                {dict.gateway.errorScenariosSubtitle}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {errorTests.map((t) => (
              <Link key={t.href} href={t.href}>
                <Button variant="secondary" size="sm">
                  <AlertTriangle className="h-3.5 w-3.5 text-[var(--brand-warning)]" />
                  <span>{t.label}</span>
                </Button>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </RestaurantThemeProvider>
  );
}
