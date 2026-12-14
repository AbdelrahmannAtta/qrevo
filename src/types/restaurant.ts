import type { LocalizedText } from './common';

export interface RestaurantTheme {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  onPrimary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  surfaceSoft: string;
  text: string;
  textMuted: string;
  textSubtle: string;
  border: string;
  borderStrong: string;
  success: string;
  successSoft: string;
  warning: string;
  warningSoft: string;
  error: string;
  errorSoft: string;
}

export type RestaurantStatus =
  | 'open'
  | 'busy'
  | 'temporarily_closed'
  | 'closed';

export type OrderType = 'dine_in' | 'takeaway' | 'delivery';

export type PaymentMethod = 'cash' | 'card_at_counter' | 'online_payment';

export interface TaxAndFeeConfig {
  taxRate: number;
  taxLabel: LocalizedText;
  taxIncluded: boolean;
  serviceChargeRate: number;
  serviceChargeLabel: LocalizedText;
  deliveryFee: number;
}

export interface Restaurant {
  id: string;
  slug: string;
  name: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  cuisine: LocalizedText;
  logoUrl: string;
  coverUrl: string;
  phone: string;
  email?: string;
  website?: string;
  theme: RestaurantTheme;
  status: RestaurantStatus;
  statusMessage?: LocalizedText;
  supportedOrderTypes: OrderType[];
  supportedPaymentMethods: PaymentMethod[];
  allowGuestCheckout: boolean;
  currencyCode: string;
  currencySymbol: LocalizedText;
  taxConfig: TaxAndFeeConfig;
  loyaltyEnabled: boolean;
  openingHours: LocalizedText;
  rating: number;
  reviewCount: number;
}

export interface Branch {
  id: string;
  restaurantId: string;
  slug: string;
  name: LocalizedText;
  address: LocalizedText;
  phone: string;
  isActive: boolean;
  openingHours: LocalizedText;
  estimatedPrepMinutes: number;
}

export interface Table {
  id: string;
  branchId: string;
  restaurantId: string;
  number: string;
  zone: LocalizedText;
  capacity: number;
  isActive: boolean;
  qrToken: string;
}

export interface QrEntryParams {
  restaurantSlug: string;
  branchId?: string;
  tableId?: string;
  token?: string;
}

export interface QrSession {
  sessionId: string;
  restaurantId: string;
  restaurantSlug: string;
  branchId: string;
  tableId?: string;
  tableNumber?: string;
  tableZone?: LocalizedText;
  qrToken?: string;
  verifiedAt: string;
  expiresAt: string;
}

export type QrValidationStatus =
  | 'valid'
  | 'invalid_qr'
  | 'restaurant_not_found'
  | 'branch_unavailable'
  | 'table_not_found'
  | 'restaurant_closed'
  | 'network_error';

export interface QrValidationResult {
  status: QrValidationStatus;
  session?: QrSession;
  restaurant?: Restaurant;
  branch?: Branch;
  table?: Table;
  message?: LocalizedText;
}
