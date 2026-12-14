import type { LocalizedText } from './common';

export interface Category {
  id: string;
  restaurantId: string;
  name: LocalizedText;
  description?: LocalizedText;
  sortOrder: number;
  isActive: boolean;
}

export type ProductAvailability =
  | 'available'
  | 'sold_out'
  | 'temporarily_unavailable'
  | 'out_of_stock';

export type ProductBadge =
  | 'bestseller'
  | 'popular'
  | 'recommended'
  | 'new'
  | 'special_offer';

export interface ProductVariant {
  id: string;
  name: LocalizedText;
  price: number;
  originalPrice?: number;
  isDefault?: boolean;
  isAvailable: boolean;
}

export interface ProductAddon {
  id: string;
  name: LocalizedText;
  price: number;
  isAvailable: boolean;
}

export interface ProductAddonGroup {
  id: string;
  name: LocalizedText;
  description?: LocalizedText;
  required: boolean;
  selectionType: 'single' | 'multiple';
  minSelection: number;
  maxSelection: number;
  addons: ProductAddon[];
}

export interface AllergenInfo {
  id: string;
  name: LocalizedText;
}

export interface Product {
  id: string;
  restaurantId: string;
  categoryId: string;
  name: LocalizedText;
  shortDescription: LocalizedText;
  fullDescription: LocalizedText;
  imageUrl: string;
  basePrice: number;
  discountPrice?: number;
  originalPrice?: number;
  availability: ProductAvailability;
  badges: ProductBadge[];
  calories?: number;
  prepTimeMinutes?: number;
  ingredients: LocalizedText[];
  allergens: AllergenInfo[];
  variants: ProductVariant[];
  addonGroups: ProductAddonGroup[];
  isFeatured?: boolean;
  rating?: number;
  reviewCount?: number;
}

export type OfferType =
  | 'percentage'
  | 'fixed'
  | 'bogo'
  | 'combo'
  | 'limited_time'
  | 'featured';

export interface Offer {
  id: string;
  restaurantId: string;
  title: LocalizedText;
  description: LocalizedText;
  imageUrl: string;
  type: OfferType;
  originalPrice?: number;
  offerPrice?: number;
  discountPercent?: number;
  discountAmount?: number;
  couponCode?: string;
  terms: LocalizedText;
  startsAt: string;
  expiresAt: string;
  isActive: boolean;
  linkedProductId?: string;
}
