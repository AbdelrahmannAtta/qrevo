import { isBackendConnected } from '@/config/env';
import { MOCK_COUPONS } from '@/data/mock/loyaltyAndEngage';
import type { CouponValidationResult } from '@/types';
import { apiFetch, mockDelay } from './apiClient';
import { readMockState } from './mockState';

export const couponService = {
  async validateCoupon(
    restaurantId: string,
    rawCode: string,
    subtotal: number
  ): Promise<CouponValidationResult> {
    const code = rawCode.trim().toUpperCase();
    if (isBackendConnected()) {
      return apiFetch<CouponValidationResult>(
        `/restaurants/${restaurantId}/coupons/validate`,
        {
          method: 'POST',
          body: JSON.stringify({ code, subtotal }),
        }
      );
    }

    await mockDelay(220);

    if (!code) {
      return {
        isValid: false,
        code,
        status: 'invalid',
        discountAmount: 0,
        message: {
          ar: 'يرجى إدخال كود الخصم أولًا.',
          en: 'Please enter a coupon code first.',
        },
      };
    }

    const coupon = MOCK_COUPONS.find(
      (c) => c.restaurantId === restaurantId && c.code === code
    );

    if (!coupon) {
      return {
        isValid: false,
        code,
        status: 'invalid',
        discountAmount: 0,
        message: {
          ar: 'كود الخصم غير صحيح لهذا المطعم.',
          en: 'This coupon code is invalid for this restaurant.',
        },
      };
    }

    if (new Date(coupon.expiresAt).getTime() < Date.now()) {
      return {
        isValid: false,
        code,
        status: 'expired',
        discountAmount: 0,
        message: {
          ar: 'عذرًا، انتهت صلاحية هذا الكوبون.',
          en: 'Sorry, this coupon has expired.',
        },
      };
    }

    const state = readMockState();
    if (state.usedCouponCodes.includes(`${restaurantId}:${code}`)) {
      return {
        isValid: false,
        code,
        status: 'already_used',
        discountAmount: 0,
        message: {
          ar: 'تم استخدام هذا الكوبون مسبقًا.',
          en: 'This coupon has already been redeemed.',
        },
      };
    }

    if (subtotal < coupon.minOrderAmount) {
      return {
        isValid: false,
        code,
        status: 'min_order_not_met',
        discountAmount: 0,
        minOrderAmount: coupon.minOrderAmount,
        message: {
          ar: `الحد الأدنى لتطبيق الكوبون هو ${coupon.minOrderAmount}.`,
          en: `Minimum order subtotal of ${coupon.minOrderAmount} is required.`,
        },
      };
    }

    let discountAmount =
      coupon.discountType === 'percentage'
        ? (subtotal * coupon.value) / 100
        : coupon.value;

    if (coupon.maxDiscount && discountAmount > coupon.maxDiscount) {
      discountAmount = coupon.maxDiscount;
    }
    discountAmount = Number(Math.min(discountAmount, subtotal).toFixed(2));

    return {
      isValid: true,
      code: coupon.code,
      status: 'valid',
      discountAmount,
      discountType: coupon.discountType,
      minOrderAmount: coupon.minOrderAmount,
      message: {
        ar: `تم تطبيق الكوبون بنجاح (خصم ${discountAmount}).`,
        en: `Coupon applied successfully (-${discountAmount}).`,
      },
    };
  },
};
