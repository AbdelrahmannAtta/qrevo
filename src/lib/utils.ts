import type { Locale, LocalizedText } from '@/types';

export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function formatCurrency(
  amount: number,
  currencySymbol: LocalizedText,
  locale: Locale
): string {
  const formattedNumber = new Intl.NumberFormat(locale === 'ar' ? 'ar-EG' : 'en-US', {
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);

  const symbol = currencySymbol[locale] || currencySymbol.en;
  return locale === 'ar' ? `${formattedNumber} ${symbol}` : `${symbol} ${formattedNumber}`;
}

export function formatDateTime(isoString: string, locale: Locale): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;
  return new Intl.DateTimeFormat(locale === 'ar' ? 'ar-EG' : 'en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
}

export function formatTimeOnly(isoString: string, locale: Locale): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat(locale === 'ar' ? 'ar-EG' : 'en-US', {
    timeStyle: 'short',
  }).format(date);
}

export function generateIdempotencyKey(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `ord-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function buildRestaurantUrl(
  restaurantSlug: string,
  subPath = '',
  sessionQuery?: { branchId?: string; tableId?: string; token?: string }
): string {
  const cleanSub = subPath ? (subPath.startsWith('/') ? subPath : `/${subPath}`) : '';
  const base = `/restaurant/${restaurantSlug}${cleanSub}`;
  if (!sessionQuery) return base;
  const params = new URLSearchParams();
  if (sessionQuery.branchId) params.set('branch', sessionQuery.branchId);
  if (sessionQuery.tableId) params.set('table', sessionQuery.tableId);
  if (sessionQuery.token) params.set('token', sessionQuery.token);
  const queryString = params.toString();
  return queryString ? `${base}?${queryString}` : base;
}
