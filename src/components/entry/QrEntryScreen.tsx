'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  MapPin,
  QrCode,
  ShieldCheck,
  Store,
  UtensilsCrossed,
  WifiOff,
  XCircle,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';
import type { QrValidationResult } from '@/types';
import { useLanguageStore } from '@/store/useLanguageStore';
import { getDictionary, tText } from '@/lib/i18n';
import { buildRestaurantUrl } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { ErrorState } from '@/components/ui/ErrorState';
import { Badge } from '@/components/ui/Badge';
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher';
import { ThemeSwitcher } from '@/components/layout/ThemeSwitcher';
import { RestaurantThemeProvider } from '@/components/layout/RestaurantThemeProvider';

interface QrEntryScreenProps {
  restaurantSlug: string;
  branchId?: string;
  tableId?: string;
  token?: string;
  isLoading: boolean;
  isError: boolean;
  result?: QrValidationResult;
  onRetry: () => void;
  autoRedirect?: boolean;
}

export function QrEntryScreen({
  restaurantSlug,
  branchId,
  tableId,
  token,
  isLoading,
  isError,
  result,
  onRetry,
  autoRedirect = true,
}: QrEntryScreenProps) {
  const router = useRouter();
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);
  const [stepIdx, setStepIdx] = React.useState(0);

  const steps = React.useMemo(
    () => [
      dict.entry.verifyingQr,
      dict.entry.loadingRestaurant,
      dict.entry.loadingBranchTable,
      dict.entry.loadingMenu,
    ],
    [dict]
  );

  React.useEffect(() => {
    if (!isLoading) return;
    const timer = setInterval(() => {
      setStepIdx((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 220);
    return () => clearInterval(timer);
  }, [isLoading, steps.length]);

  const menuUrl = React.useMemo(
    () =>
      buildRestaurantUrl(restaurantSlug, 'menu', {
        branchId: result?.branch?.id || branchId,
        tableId: result?.table?.id || tableId,
        token: result?.session?.qrToken || token,
      }),
    [restaurantSlug, result, branchId, tableId, token]
  );

  React.useEffect(() => {
    if (!autoRedirect || isLoading || result?.status !== 'valid') return;
    const t = setTimeout(() => {
      router.replace(menuUrl);
    }, 1150);
    return () => clearTimeout(t);
  }, [autoRedirect, isLoading, result?.status, menuUrl, router]);

  const ArrowIcon = locale === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <RestaurantThemeProvider theme={result?.restaurant?.theme}>
      <div className="min-h-dvh flex flex-col justify-between p-4 sm:p-6">
        <header className="mx-auto flex w-full max-w-xl items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl px-2 py-1 text-sm font-bold text-[var(--brand-text)] hover:bg-[var(--brand-surface-soft)]"
          >
            <QrCode className="h-5 w-5 text-[var(--brand-primary)]" />
            <span>{dict.brand.platformName}</span>
          </Link>
          <div className="flex items-center gap-2">
            <ThemeSwitcher />
            <LanguageSwitcher />
          </div>
        </header>

        <main className="mx-auto my-auto w-full max-w-lg py-8">
          {isLoading ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-3xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-7 sm:p-9 shadow-sm text-center space-y-6"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--brand-primary-soft)] text-[var(--brand-primary)]">
                <QrCode className="h-8 w-8 animate-pulse" />
              </div>

              <div className="space-y-2">
                <h1 className="text-lg sm:text-xl font-bold">
                  {steps[stepIdx]}
                </h1>
                <div className="mx-auto h-2 w-48 overflow-hidden rounded-full bg-[var(--brand-surface-soft)]">
                  <motion.div
                    className="h-full rounded-full bg-[var(--brand-primary)]"
                    initial={{ width: '20%' }}
                    animate={{ width: `${((stepIdx + 1) / steps.length) * 100}%` }}
                    transition={{ duration: 0.25 }}
                  />
                </div>
              </div>

              <div className="space-y-2 text-start rounded-2xl bg-[var(--brand-surface-soft)] p-4">
                {steps.map((label, idx) => (
                  <div
                    key={label}
                    className="flex items-center gap-2.5 text-xs sm:text-sm"
                  >
                    <span
                      className={
                        idx <= stepIdx
                          ? 'text-[var(--brand-success)]'
                          : 'text-[var(--brand-text-subtle)]'
                      }
                    >
                      <CheckCircle2 className="h-4 w-4" />
                    </span>
                    <span
                      className={
                        idx <= stepIdx
                          ? 'font-medium text-[var(--brand-text)]'
                          : 'text-[var(--brand-text-subtle)]'
                      }
                    >
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : isError || result?.status === 'network_error' ? (
            <ErrorState
              icon={<WifiOff className="h-7 w-7" />}
              title={dict.entry.networkErrorTitle}
              description={dict.entry.networkErrorDesc}
              onRetry={onRetry}
              retryLabel={dict.common.retry}
              secondaryAction={
                <Link href="/">
                  <Button variant="outline">{dict.entry.returnHome}</Button>
                </Link>
              }
            />
          ) : result?.status === 'invalid_qr' ? (
            <ErrorState
              icon={<QrCode className="h-7 w-7" />}
              title={dict.entry.invalidQrTitle}
              description={dict.entry.invalidQrDesc}
              onRetry={onRetry}
              retryLabel={dict.common.retry}
              secondaryAction={
                <Link href="/">
                  <Button variant="outline">{dict.entry.returnHome}</Button>
                </Link>
              }
            />
          ) : result?.status === 'restaurant_not_found' || !result ? (
            <ErrorState
              icon={<Store className="h-7 w-7" />}
              title={dict.entry.restaurantNotFoundTitle}
              description={dict.entry.restaurantNotFoundDesc}
              secondaryAction={
                <Link href="/">
                  <Button variant="primary">{dict.entry.returnHome}</Button>
                </Link>
              }
            />
          ) : result.status === 'branch_unavailable' ? (
            <ErrorState
              icon={<MapPin className="h-7 w-7" />}
              title={dict.entry.branchUnavailableTitle}
              description={dict.entry.branchUnavailableDesc}
              secondaryAction={
                <Link href="/">
                  <Button variant="primary">{dict.entry.returnHome}</Button>
                </Link>
              }
            />
          ) : result.status === 'table_not_found' ? (
            <ErrorState
              icon={<XCircle className="h-7 w-7" />}
              title={dict.entry.tableNotFoundTitle}
              description={dict.entry.tableNotFoundDesc}
              secondaryAction={
                <div className="flex flex-wrap gap-2 justify-center">
                  <Link
                    href={buildRestaurantUrl(restaurantSlug, 'menu', {
                      branchId: result.branch?.id,
                    })}
                  >
                    <Button variant="primary">
                      {dict.entry.browseTakeawayInstead}
                    </Button>
                  </Link>
                  <Link href="/">
                    <Button variant="outline">{dict.entry.returnHome}</Button>
                  </Link>
                </div>
              }
            />
          ) : result.status === 'restaurant_closed' ? (
            <ErrorState
              icon={<Clock className="h-7 w-7" />}
              title={dict.entry.restaurantClosedTitle}
              description={
                tText(result.message, locale) || dict.entry.restaurantClosedDesc
              }
              secondaryAction={
                <Link href="/">
                  <Button variant="primary">{dict.entry.returnHome}</Button>
                </Link>
              }
            />
          ) : result.status === 'valid' && result.restaurant && result.branch ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-3xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-7 sm:p-9 shadow-md text-center space-y-6"
            >
              <div className="mx-auto relative h-20 w-20 overflow-hidden rounded-2xl border border-[var(--brand-border)] shadow-sm">
                <Image
                  src={result.restaurant.logoUrl}
                  alt={tText(result.restaurant.name, locale)}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>

              <div className="space-y-2">
                <Badge tone="success">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {dict.entry.tableVerified}
                </Badge>
                <h1 className="text-2xl font-extrabold text-[var(--brand-text)]">
                  {tText(result.restaurant.name, locale)}
                </h1>
                <p className="text-sm text-[var(--brand-text-muted)]">
                  {tText(result.restaurant.tagline, locale)}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-start">
                <div className="rounded-2xl bg-[var(--brand-surface-soft)] p-3.5 border border-[var(--brand-border)]">
                  <p className="text-xs text-[var(--brand-text-muted)] flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[var(--brand-primary)]" />
                    {dict.common.branch}
                  </p>
                  <p className="mt-1 text-sm font-bold">
                    {tText(result.branch.name, locale)}
                  </p>
                </div>

                <div className="rounded-2xl bg-[var(--brand-surface-soft)] p-3.5 border border-[var(--brand-border)]">
                  <p className="text-xs text-[var(--brand-text-muted)] flex items-center gap-1.5">
                    <UtensilsCrossed className="h-3.5 w-3.5 text-[var(--brand-primary)]" />
                    {dict.common.table}
                  </p>
                  <p className="mt-1 text-sm font-bold font-mono-num">
                    {result.table
                      ? `${dict.header.tableLabel} ${result.table.number} • ${tText(
                          result.table.zone,
                          locale
                        )}`
                      : dict.header.takeawayMode}
                  </p>
                </div>
              </div>

              <Link href={menuUrl} className="block">
                <Button size="lg" fullWidth>
                  <span>{dict.entry.openingMenu}</span>
                  <ArrowIcon className="h-4 w-4" />
                </Button>
              </Link>
            </motion.div>
          ) : null}
        </main>

        <footer className="text-center text-xs text-[var(--brand-text-subtle)]">
          {dict.brand.poweredBy}
        </footer>
      </div>
    </RestaurantThemeProvider>
  );
}
