import { isBackendConnected } from '@/config/env';
import { MOCK_PRODUCTS } from '@/data/mock/menus';
import { MOCK_BRANCHES, MOCK_RESTAURANTS, MOCK_TABLES } from '@/data/mock/restaurants';
import type {
  CartItem,
  Order,
  OrderItem,
  OrderReview,
  OrderStatus,
  OrderTimelineStep,
  PlaceOrderPayload,
} from '@/types';
import { apiFetch, mockDelay, ServiceRequestError } from './apiClient';
import { computePriceSummaryFromConfig } from './cartService';
import { couponService } from './couponService';
import { readMockState, writeMockState } from './mockState';

const ACTIVE_PIPELINE: OrderStatus[] = [
  'pending',
  'confirmed',
  'preparing',
  'ready',
  'served',
  'completed',
];

const STEP_COPY: Record<
  OrderStatus,
  { label: { ar: string; en: string }; description: { ar: string; en: string } }
> = {
  pending: {
    label: { ar: 'تم إرسال الطلب', en: 'Order Placed' },
    description: { ar: 'في انتظار تأكيد المطعم', en: 'Waiting for restaurant confirmation' },
  },
  confirmed: {
    label: { ar: 'تم تأكيد الطلب', en: 'Order Confirmed' },
    description: { ar: 'تم قبول الطلب وإرساله للمطبخ', en: 'Accepted and sent to kitchen' },
  },
  preparing: {
    label: { ar: 'جاري التحضير', en: 'Preparing Your Order' },
    description: { ar: 'يقوم فريق المطبخ بتجهيز طلبك', en: 'Kitchen team is crafting your order' },
  },
  ready: {
    label: { ar: 'جاهز للتقديم', en: 'Order Ready' },
    description: { ar: 'طلبك جاهز للتقديم أو الاستلام', en: 'Your order is ready' },
  },
  served: {
    label: { ar: 'تم التقديم', en: 'Order Served' },
    description: { ar: 'تم توصيل الطلب للترابيزة', en: 'Served to your table' },
  },
  completed: {
    label: { ar: 'مكتمل', en: 'Completed' },
    description: { ar: 'شكرًا لطلبك معنا!', en: 'Thank you for dining with us!' },
  },
  rejected: {
    label: { ar: 'مرفوض', en: 'Rejected' },
    description: { ar: 'تعذر تنفيذ الطلب', en: 'Order could not be fulfilled' },
  },
  cancelled: {
    label: { ar: 'ملغي', en: 'Cancelled' },
    description: { ar: 'تم إلغاء الطلب', en: 'Order was cancelled' },
  },
};

function buildTimeline(currentStatus: OrderStatus, createdAt: string): OrderTimelineStep[] {
  const currentIdx = ACTIVE_PIPELINE.indexOf(currentStatus);
  return ACTIVE_PIPELINE.map((status, idx) => ({
    status,
    label: STEP_COPY[status].label,
    description: STEP_COPY[status].description,
    timestamp: idx <= currentIdx ? createdAt : undefined,
    isCompleted: currentIdx >= 0 && idx < currentIdx,
    isCurrent: status === currentStatus,
  }));
}

export const orderService = {
  async placeOrder(
    payload: PlaceOrderPayload,
    options?: { simulateFailure?: boolean }
  ): Promise<Order> {
    if (isBackendConnected()) {
      return apiFetch<Order>('/orders', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    }

    await mockDelay(420);

    if (options?.simulateFailure) {
      throw new ServiceRequestError(
        'Simulated network timeout before confirmation',
        'NETWORK_TIMEOUT',
        503
      );
    }

    const state = readMockState();

    // Idempotency protection: never create duplicate orders for same key
    const existingOrderId = state.idempotencyMap[payload.idempotencyKey];
    if (existingOrderId) {
      const existing = state.orders.find((o) => o.id === existingOrderId);
      if (existing) return existing;
    }

    const restaurant = MOCK_RESTAURANTS.find((r) => r.id === payload.restaurantId);
    const branch = MOCK_BRANCHES.find((b) => b.id === payload.branchId);
    const table = payload.tableId
      ? MOCK_TABLES.find((t) => t.id === payload.tableId)
      : undefined;

    if (!restaurant || !branch || !branch.isActive) {
      throw new ServiceRequestError(
        'Restaurant or branch unavailable',
        'BRANCH_UNAVAILABLE',
        400
      );
    }

    // Authoritative item validation and pricing
    const orderItems: OrderItem[] = [];
    let subtotal = 0;
    let itemDiscounts = 0;

    for (const reqItem of payload.items) {
      const product = MOCK_PRODUCTS.find(
        (p) => p.id === reqItem.productId && p.restaurantId === restaurant.id
      );
      if (!product || product.availability !== 'available') {
        throw new ServiceRequestError(
          `Product ${reqItem.productId} is unavailable`,
          'PRODUCT_UNAVAILABLE',
          409
        );
      }

      let basePrice = product.discountPrice ?? product.basePrice;
      let originalBase = product.originalPrice ?? product.basePrice;
      let variantName = undefined;

      if (reqItem.variantId && product.variants.length > 0) {
        const variant = product.variants.find((v) => v.id === reqItem.variantId);
        if (!variant || !variant.isAvailable) {
          throw new ServiceRequestError(
            `Variant ${reqItem.variantId} is unavailable`,
            'VARIANT_UNAVAILABLE',
            409
          );
        }
        basePrice = variant.price;
        originalBase = variant.originalPrice ?? variant.price;
        variantName = variant.name;
      }

      const addonsSum = reqItem.addons.reduce((acc, a) => acc + a.price, 0);
      const unitPrice = Number((basePrice + addonsSum).toFixed(2));
      const totalPrice = Number((unitPrice * reqItem.quantity).toFixed(2));
      subtotal += totalPrice;
      if (originalBase > basePrice) {
        itemDiscounts += (originalBase - basePrice) * reqItem.quantity;
      }

      orderItems.push({
        id: `oi-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        productId: product.id,
        productName: product.name,
        productImage: product.imageUrl,
        variantId: reqItem.variantId,
        variantName,
        addons: reqItem.addons,
        quantity: reqItem.quantity,
        unitPrice,
        totalPrice,
        specialInstructions: reqItem.specialInstructions,
      });
    }

    let couponDiscount = 0;
    if (payload.couponCode) {
      const couponRes = await couponService.validateCoupon(
        restaurant.id,
        payload.couponCode,
        subtotal
      );
      if (couponRes.isValid) {
        couponDiscount = couponRes.discountAmount;
      }
    }

    let loyaltyDiscount = 0;
    let appliedRewardName = undefined;
    if (payload.rewardId) {
      const reward = state.rewards.find(
        (r) => r.id === payload.rewardId && r.restaurantId === restaurant.id
      );
      if (reward) {
        loyaltyDiscount = Math.min(
          reward.discountAmount ?? 0,
          Math.max(0, subtotal - couponDiscount)
        );
        appliedRewardName = reward.name;
      }
    }

    const summary = computePriceSummaryFromConfig({
      restaurant,
      subtotal,
      itemDiscounts,
      couponDiscount,
      loyaltyDiscount,
      orderType: payload.orderType,
    });

    const nowIso = new Date().toISOString();
    const orderNumber = `${restaurant.slug.slice(0, 2).toUpperCase()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;
    const orderId = `ord-${Date.now()}`;

    const newOrder: Order = {
      id: orderId,
      orderNumber,
      restaurantId: restaurant.id,
      restaurantSlug: restaurant.slug,
      restaurantName: restaurant.name,
      branchId: branch.id,
      branchName: branch.name,
      tableId: table?.id,
      tableNumber: table?.number,
      orderType: payload.orderType,
      status: 'pending',
      paymentMethod: payload.paymentMethod,
      paymentStatus:
        payload.paymentMethod === 'online_payment'
          ? 'pending'
          : 'pay_at_counter',
      customerName: payload.customerName,
      customerPhone: payload.customerPhone,
      customerEmail: payload.customerEmail,
      deliveryAddress: payload.deliveryAddress,
      items: orderItems,
      summary,
      appliedCouponCode: couponDiscount > 0 ? payload.couponCode : undefined,
      appliedRewardName,
      estimatedMinutes: branch.estimatedPrepMinutes,
      createdAt: nowIso,
      updatedAt: nowIso,
      timeline: buildTimeline('pending', nowIso),
      canReorder: true,
      hasReview: false,
    };

    const nextNotifications = [
      {
        id: `notif-${Date.now()}`,
        restaurantId: restaurant.id,
        type: 'order_confirmed' as const,
        title: {
          ar: `تم استلام الطلب #${orderNumber}`,
          en: `Order #${orderNumber} Received`,
        },
        description: {
          ar: 'طلبك الآن قيد المراجعة وسيتم تأكيده خلال لحظات.',
          en: 'Your order is pending confirmation from the kitchen.',
        },
        timestamp: nowIso,
        isRead: false,
        relatedOrderId: orderId,
      },
      ...state.notifications,
    ];

    writeMockState({
      ...state,
      orders: [newOrder, ...state.orders],
      notifications: nextNotifications,
      idempotencyMap: {
        ...state.idempotencyMap,
        [payload.idempotencyKey]: orderId,
      },
    });

    return newOrder;
  },

  async getOrderById(orderId: string): Promise<Order | null> {
    if (isBackendConnected()) {
      return apiFetch<Order | null>(`/orders/${orderId}`);
    }
    await mockDelay(120);
    const state = readMockState();
    return state.orders.find((o) => o.id === orderId) ?? null;
  },

  async getOrderHistory(restaurantId?: string): Promise<Order[]> {
    if (isBackendConnected()) {
      const qs = restaurantId ? `?restaurantId=${restaurantId}` : '';
      return apiFetch<Order[]>(`/orders/me${qs}`);
    }
    await mockDelay(160);
    const state = readMockState();
    const list = restaurantId
      ? state.orders.filter((o) => o.restaurantId === restaurantId)
      : state.orders;
    return [...list].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  },

  advanceMockOrderStatus(orderId: string, explicitStatus?: OrderStatus): Order | null {
    const state = readMockState();
    const idx = state.orders.findIndex((o) => o.id === orderId);
    if (idx === -1) return null;

    const current = state.orders[idx];
    let nextStatus = explicitStatus;

    if (!nextStatus) {
      const currentPos = ACTIVE_PIPELINE.indexOf(current.status);
      if (currentPos === -1 || currentPos >= ACTIVE_PIPELINE.length - 1) {
        return current;
      }
      nextStatus = ACTIVE_PIPELINE[currentPos + 1];
    }

    const nowIso = new Date().toISOString();
    const updatedOrder: Order = {
      ...current,
      status: nextStatus,
      updatedAt: nowIso,
      paymentStatus:
        nextStatus === 'completed' ? 'paid' : current.paymentStatus,
      timeline: current.timeline.map((step) => {
        const stepIdx = ACTIVE_PIPELINE.indexOf(step.status);
        const targetIdx = ACTIVE_PIPELINE.indexOf(nextStatus!);
        if (targetIdx === -1) {
          return { ...step, isCurrent: false };
        }
        return {
          ...step,
          timestamp:
            stepIdx <= targetIdx ? step.timestamp || nowIso : undefined,
          isCompleted: stepIdx < targetIdx,
          isCurrent: stepIdx === targetIdx,
        };
      }),
    };

    const nextOrders = [...state.orders];
    nextOrders[idx] = updatedOrder;

    // Award loyalty points once when order completes (backend-confirmed, no duplicates)
    let nextLoyaltyAccounts = state.loyaltyAccounts;
    let nextLoyaltyTransactions = state.loyaltyTransactions;
    if (
      nextStatus === 'completed' &&
      current.status !== 'completed' &&
      !updatedOrder.pointsEarned
    ) {
      const earned = Math.max(10, Math.round(updatedOrder.summary.totalAmount * 0.1));
      updatedOrder.pointsEarned = earned;
      const acct = state.loyaltyAccounts[current.restaurantId];
      if (acct) {
        nextLoyaltyAccounts = {
          ...state.loyaltyAccounts,
          [current.restaurantId]: {
            ...acct,
            currentPoints: acct.currentPoints + earned,
            totalEarnedPoints: acct.totalEarnedPoints + earned,
            completedVisits: Math.min(acct.requiredVisits, acct.completedVisits + 1),
            updatedAt: nowIso,
          },
        };
        nextLoyaltyTransactions = [
          {
            id: `lt-${Date.now()}`,
            restaurantId: current.restaurantId,
            type: 'points_earned',
            pointsDelta: earned,
            description: {
              ar: `نقاط مكتسبة عن الطلب #${current.orderNumber}`,
              en: `Points earned from Order #${current.orderNumber}`,
            },
            orderId: current.id,
            orderNumber: current.orderNumber,
            createdAt: nowIso,
          },
          ...state.loyaltyTransactions,
        ];
      }
    }

    const notifMap: Partial<Record<OrderStatus, 'order_confirmed' | 'order_preparing' | 'order_ready' | 'order_completed'>> = {
      confirmed: 'order_confirmed',
      preparing: 'order_preparing',
      ready: 'order_ready',
      completed: 'order_completed',
    };

    let nextNotifications = state.notifications;
    const notifType = notifMap[nextStatus];
    if (notifType) {
      nextNotifications = [
        {
          id: `notif-${Date.now()}-${nextStatus}`,
          restaurantId: current.restaurantId,
          type: notifType,
          title: {
            ar: `${STEP_COPY[nextStatus].label.ar} • #${current.orderNumber}`,
            en: `${STEP_COPY[nextStatus].label.en} • #${current.orderNumber}`,
          },
          description: STEP_COPY[nextStatus].description,
          timestamp: nowIso,
          isRead: false,
          relatedOrderId: current.id,
        },
        ...state.notifications,
      ];
    }

    writeMockState({
      ...state,
      orders: nextOrders,
      loyaltyAccounts: nextLoyaltyAccounts,
      loyaltyTransactions: nextLoyaltyTransactions,
      notifications: nextNotifications,
    });

    return updatedOrder;
  },

  subscribeToOrderUpdates(
    orderId: string,
    onUpdate: (order: Order) => void
  ): () => void {
    // In production: connect EventSource / WebSocket to env.wsUrl or SSE endpoint
    // In mock mode: gently advance active order status every 6 seconds
    const interval = setInterval(() => {
      const state = readMockState();
      const order = state.orders.find((o) => o.id === orderId);
      if (!order) return;
      if (
        order.status === 'completed' ||
        order.status === 'rejected' ||
        order.status === 'cancelled'
      ) {
        return;
      }
      const updated = orderService.advanceMockOrderStatus(orderId);
      if (updated) onUpdate(updated);
    }, 6500);

    return () => clearInterval(interval);
  },

  async submitOrderReview(params: {
    orderId: string;
    restaurantId: string;
    overallRating: number;
    foodRating: number;
    serviceRating: number;
    comment?: string;
  }): Promise<OrderReview> {
    if (isBackendConnected()) {
      return apiFetch<OrderReview>(`/orders/${params.orderId}/review`, {
        method: 'POST',
        body: JSON.stringify(params),
      });
    }

    await mockDelay(250);
    const state = readMockState();
    const review: OrderReview = {
      id: `rev-${Date.now()}`,
      orderId: params.orderId,
      restaurantId: params.restaurantId,
      overallRating: params.overallRating,
      foodRating: params.foodRating,
      serviceRating: params.serviceRating,
      comment: params.comment,
      createdAt: new Date().toISOString(),
    };

    const nextOrders = state.orders.map((o) =>
      o.id === params.orderId ? { ...o, hasReview: true } : o
    );

    writeMockState({
      ...state,
      orders: nextOrders,
      reviews: [review, ...state.reviews],
    });

    return review;
  },

  async buildReorderCartItems(
    restaurantId: string,
    order: Order
  ): Promise<{
    availableItems: Omit<CartItem, 'id' | 'addedAt'>[];
    unavailableNames: { ar: string; en: string }[];
  }> {
    await mockDelay(150);
    const availableItems: Omit<CartItem, 'id' | 'addedAt'>[] = [];
    const unavailableNames: { ar: string; en: string }[] = [];

    for (const item of order.items) {
      const product = MOCK_PRODUCTS.find(
        (p) => p.id === item.productId && p.restaurantId === restaurantId
      );
      if (!product || product.availability !== 'available') {
        unavailableNames.push(item.productName);
        continue;
      }

      let basePrice = product.discountPrice ?? product.basePrice;
      if (item.variantId && product.variants.length > 0) {
        const variant = product.variants.find((v) => v.id === item.variantId);
        if (!variant || !variant.isAvailable) {
          unavailableNames.push(item.productName);
          continue;
        }
        basePrice = variant.price;
      }

      const addonsSum = item.addons.reduce((acc, a) => acc + a.price, 0);
      const unitTotalPrice = Number((basePrice + addonsSum).toFixed(2));

      availableItems.push({
        restaurantId,
        productId: product.id,
        productName: product.name,
        productImage: product.imageUrl,
        variantId: item.variantId,
        variantName: item.variantName,
        unitBasePrice: basePrice,
        addons: item.addons,
        unitTotalPrice,
        quantity: item.quantity,
        totalPrice: Number((unitTotalPrice * item.quantity).toFixed(2)),
        specialInstructions: item.specialInstructions,
      });
    }

    return { availableItems, unavailableNames };
  },
};
