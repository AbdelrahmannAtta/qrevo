import { isBackendConnected } from '@/config/env';
import { MOCK_PRODUCTS } from '@/data/mock/menus';
import { MOCK_RESTAURANTS } from '@/data/mock/restaurants';
import type {
  AppliedCoupon,
  AppliedReward,
  CartItem,
  CartSelectedAddon,
  CartValidationIssue,
  CartValidationResult,
  OrderType,
  PriceSummary,
  Restaurant,
} from '@/types';
import { apiFetch, mockDelay } from './apiClient';
import { couponService } from './couponService';

export function computePriceSummaryFromConfig(params: {
  restaurant: Restaurant;
  subtotal: number;
  itemDiscounts?: number;
  couponDiscount?: number;
  loyaltyDiscount?: number;
  orderType: OrderType;
}): PriceSummary {
  const {
    restaurant,
    subtotal,
    itemDiscounts = 0,
    couponDiscount = 0,
    loyaltyDiscount = 0,
    orderType,
  } = params;

  const { taxConfig } = restaurant;
  const taxableBase = Math.max(0, subtotal - couponDiscount - loyaltyDiscount);
  const taxAmount = taxConfig.taxIncluded
    ? 0
    : Number(((taxableBase * taxConfig.taxRate) / 100).toFixed(2));

  const serviceChargeAmount =
    orderType === 'dine_in' && taxConfig.serviceChargeRate > 0
      ? Number(((taxableBase * taxConfig.serviceChargeRate) / 100).toFixed(2))
      : 0;

  const deliveryFee =
    orderType === 'delivery' ? taxConfig.deliveryFee : 0;

  const totalAmount = Number(
    Math.max(
      0,
      taxableBase + taxAmount + serviceChargeAmount + deliveryFee
    ).toFixed(2)
  );

  return {
    subtotal: Number(subtotal.toFixed(2)),
    itemDiscounts: Number(itemDiscounts.toFixed(2)),
    couponDiscount: Number(couponDiscount.toFixed(2)),
    loyaltyDiscount: Number(loyaltyDiscount.toFixed(2)),
    taxAmount,
    taxRate: taxConfig.taxRate,
    taxLabel: taxConfig.taxLabel,
    serviceChargeAmount,
    serviceChargeRate: orderType === 'dine_in' ? taxConfig.serviceChargeRate : 0,
    serviceChargeLabel: taxConfig.serviceChargeLabel,
    deliveryFee,
    totalAmount,
    currencyCode: restaurant.currencyCode,
    currencySymbol: restaurant.currencySymbol,
  };
}

export const cartService = {
  async validateAndPriceCart(params: {
    restaurantId: string;
    orderType: OrderType;
    items: CartItem[];
    appliedCoupon: AppliedCoupon | null;
    appliedReward: AppliedReward | null;
  }): Promise<CartValidationResult> {
    if (isBackendConnected()) {
      return apiFetch<CartValidationResult>('/cart/validate', {
        method: 'POST',
        body: JSON.stringify(params),
      });
    }

    await mockDelay(140);

    const restaurant =
      MOCK_RESTAURANTS.find((r) => r.id === params.restaurantId) ??
      MOCK_RESTAURANTS[0];

    const issues: CartValidationIssue[] = [];
    const validatedItems: CartItem[] = [];
    let subtotal = 0;
    let itemDiscounts = 0;

    for (const item of params.items) {
      const product = MOCK_PRODUCTS.find(
        (p) => p.id === item.productId && p.restaurantId === params.restaurantId
      );

      if (!product || product.availability !== 'available') {
        issues.push({
          itemId: item.id,
          productId: item.productId,
          type: 'unavailable',
          message: {
            ar: `الصنف "${item.productName.ar}" لم يعد متاحًا حاليًا.`,
            en: `"${item.productName.en}" is no longer available.`,
          },
        });
        validatedItems.push(item);
        continue;
      }

      // Authoritative variant price lookup
      let authBasePrice = product.discountPrice ?? product.basePrice;
      let authOriginalBase = product.originalPrice ?? product.basePrice;
      if (item.variantId && product.variants.length > 0) {
        const variant = product.variants.find((v) => v.id === item.variantId);
        if (!variant || !variant.isAvailable) {
          issues.push({
            itemId: item.id,
            productId: item.productId,
            type: 'option_unavailable',
            message: {
              ar: `الحجم المختار لـ "${product.name.ar}" غير متاح.`,
              en: `Selected option for "${product.name.en}" is unavailable.`,
            },
          });
          validatedItems.push(item);
          continue;
        }
        authBasePrice = variant.price;
        authOriginalBase = variant.originalPrice ?? variant.price;
      }

      // Authoritative addon prices lookup
      const validatedAddons: CartSelectedAddon[] = [];
      let addonsSum = 0;
      for (const selAddon of item.addons) {
        const grp = product.addonGroups.find((g) => g.id === selAddon.groupId);
        const opt = grp?.addons.find((a) => a.id === selAddon.addonId);
        if (!opt || !opt.isAvailable) {
          issues.push({
            itemId: item.id,
            productId: item.productId,
            type: 'option_unavailable',
            message: {
              ar: `الإضافة "${selAddon.addonName.ar}" غير متوفرة حاليًا.`,
              en: `Add-on "${selAddon.addonName.en}" is currently unavailable.`,
            },
          });
        } else {
          validatedAddons.push({
            ...selAddon,
            price: opt.price,
          });
          addonsSum += opt.price;
        }
      }

      const authUnitTotal = Number((authBasePrice + addonsSum).toFixed(2));
      if (Math.abs(authUnitTotal - item.unitTotalPrice) > 0.01) {
        issues.push({
          itemId: item.id,
          productId: item.productId,
          type: 'price_changed',
          message: {
            ar: `تم تحديث سعر "${product.name.ar}" وفق قائمة الأسعار الحالية.`,
            en: `Price for "${product.name.en}" was updated to current menu pricing.`,
          },
          oldPrice: item.unitTotalPrice,
          newPrice: authUnitTotal,
        });
      }

      const lineTotal = Number((authUnitTotal * item.quantity).toFixed(2));
      subtotal += lineTotal;
      if (authOriginalBase > authBasePrice) {
        itemDiscounts += (authOriginalBase - authBasePrice) * item.quantity;
      }

      validatedItems.push({
        ...item,
        unitBasePrice: authBasePrice,
        addons: validatedAddons,
        unitTotalPrice: authUnitTotal,
        totalPrice: lineTotal,
      });
    }

    let couponDiscount = 0;
    if (params.appliedCoupon && subtotal > 0) {
      const couponCheck = await couponService.validateCoupon(
        params.restaurantId,
        params.appliedCoupon.code,
        subtotal
      );
      if (couponCheck.isValid) {
        couponDiscount = couponCheck.discountAmount;
      }
    }

    const loyaltyDiscount = params.appliedReward
      ? Math.min(params.appliedReward.discountAmount, Math.max(0, subtotal - couponDiscount))
      : 0;

    const summary = computePriceSummaryFromConfig({
      restaurant,
      subtotal,
      itemDiscounts,
      couponDiscount,
      loyaltyDiscount,
      orderType: params.orderType,
    });

    const hasBlockingIssue = issues.some(
      (i) => i.type === 'unavailable' || i.type === 'option_unavailable'
    );

    return {
      isValid: !hasBlockingIssue,
      issues,
      summary,
      validatedItems,
    };
  },
};
