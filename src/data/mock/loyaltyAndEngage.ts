import type {
  AppNotification,
  LoyaltyAccount,
  LoyaltyProgram,
  LoyaltyTransaction,
  Order,
  Reward,
} from '@/types';

export const MOCK_LOYALTY_PROGRAMS: LoyaltyProgram[] = [
  {
    id: 'lp-saffron-house',
    restaurantId: 'rest-saffron-house',
    name: {
      ar: 'نادي ضيوف الزعفران',
      en: 'Saffron Circle Loyalty',
    },
    enabledTypes: ['points', 'visits', 'tier'],
    pointsPerUnit: 10,
    currencyUnitAmount: 100,
    visitTargetCount: 5,
    visitRewardDescription: {
      ar: 'مولتن كيك شوكولاتة أو موهيتو مجاني في الزيارة الخامسة!',
      en: 'Free Belgian Molten Fondant or Berry Mojito on your 5th eligible order!',
    },
    tiers: [
      {
        tier: 'bronze',
        name: { ar: 'برونزي', en: 'Bronze' },
        minPoints: 0,
        multiplier: 1,
        accentColor: '#A16207',
        perks: [
          { ar: '10 نقاط لكل 100 ج.م', en: '10 pts per 100 EGP spent' },
          { ar: 'عروض الأعضاء الشهرية', en: 'Monthly member deals' },
        ],
      },
      {
        tier: 'silver',
        name: { ar: 'فضي', en: 'Silver' },
        minPoints: 300,
        multiplier: 1.25,
        accentColor: '#64748B',
        perks: [
          { ar: 'مضاعف نقاط ×1.25', en: '1.25x points multiplier' },
          { ar: 'مشروب مجاني في عيد ميلادك', en: 'Complimentary birthday drink' },
        ],
      },
      {
        tier: 'gold',
        name: { ar: 'ذهبي', en: 'Gold' },
        minPoints: 800,
        multiplier: 1.5,
        accentColor: '#D97706',
        perks: [
          { ar: 'مضاعف نقاط ×1.5', en: '1.5x points multiplier' },
          { ar: 'أولوية تحضير في أوقات الذروة', en: 'Priority kitchen prep' },
          { ar: 'مقبلات مجانية شهريًا', en: 'Monthly complimentary starter' },
        ],
      },
      {
        tier: 'platinum',
        name: { ar: 'بلاتيني', en: 'Platinum' },
        minPoints: 1800,
        multiplier: 2,
        accentColor: '#0F172A',
        perks: [
          { ar: 'مضاعف نقاط ×2', en: '2x points multiplier' },
          { ar: 'دعوات تذوق الأطباق الجديدة', en: 'Chef tasting invitations' },
          { ar: 'توصيل مجاني دائمًا', en: 'Always free delivery' },
        ],
      },
    ],
    rulesSummary: {
      ar: 'تُمنح النقاط بعد تأكيد واكتمال الطلب من المطعم فقط، وتُخصم تلقائيًا في حالة إلغاء الطلب أو استرداده.',
      en: 'Points are awarded only after backend order confirmation/completion and automatically reversed on refunds or cancellations.',
    },
  },
  {
    id: 'lp-roast-craft',
    restaurantId: 'rest-roast-craft',
    name: {
      ar: 'بطاقة عشاق القهوة',
      en: 'Roast & Craft Coffee Pass',
    },
    enabledTypes: ['visits', 'points'],
    pointsPerUnit: 15,
    currencyUnitAmount: 100,
    visitTargetCount: 5,
    visitRewardDescription: {
      ar: 'اشتري 4 مرات واحصل على قهوة مختصة مجانية في الزيارة الخامسة!',
      en: 'Complete 4 visits and enjoy your 5th specialty coffee on the house!',
    },
    tiers: [
      {
        tier: 'bronze',
        name: { ar: 'عضو', en: 'Member' },
        minPoints: 0,
        multiplier: 1,
        accentColor: '#78350F',
        perks: [{ ar: '15 نقطة لكل 100 ج.م', en: '15 pts per 100 EGP' }],
      },
    ],
    rulesSummary: {
      ar: 'يُحتسب الطلب المؤهل عند اكتماله فقط ولا يُدمج رصيد المطعم مع أي مطعم آخر.',
      en: 'Eligible visits count upon order completion and remain dedicated to Roast & Craft only.',
    },
  },
];

export const MOCK_LOYALTY_ACCOUNTS: Record<string, LoyaltyAccount> = {
  'rest-saffron-house': {
    id: 'la-sh-demo',
    restaurantId: 'rest-saffron-house',
    customerId: 'cust-demo-1',
    currentPoints: 460,
    totalEarnedPoints: 760,
    redeemedPoints: 300,
    completedVisits: 3,
    requiredVisits: 5,
    currentTier: 'silver',
    nextTier: 'gold',
    pointsToNextTier: 340,
    updatedAt: '2026-12-10T18:00:00Z',
  },
  'rest-roast-craft': {
    id: 'la-rc-demo',
    restaurantId: 'rest-roast-craft',
    customerId: 'cust-demo-1',
    currentPoints: 210,
    totalEarnedPoints: 210,
    redeemedPoints: 0,
    completedVisits: 4,
    requiredVisits: 5,
    currentTier: 'bronze',
    nextTier: null,
    pointsToNextTier: 0,
    updatedAt: '2026-12-11T10:30:00Z',
  },
};

export const MOCK_REWARDS: Reward[] = [
  {
    id: 'rew-sh-mojito',
    restaurantId: 'rest-saffron-house',
    name: { ar: 'موهيتو توت بري مجاني', en: 'Free Wild Berry Mojito' },
    description: {
      ar: 'احصل على موهيتو التوت البري المنعش مجانًا مع طلبك الحالي.',
      en: 'Redeem for a complimentary Wild Berry & Mint Mojito on your order.',
    },
    type: 'free_product',
    requiredPoints: 150,
    discountAmount: 85,
    freeProductId: 'prod-sh-berry-mojito',
    expiresAt: '2027-06-30T23:59:59Z',
    isRepeatable: true,
    status: 'available',
    terms: {
      ar: 'صالح للطلبات بقيمة 150 ج.م أو أكثر.',
      en: 'Valid on orders of 150 EGP or more.',
    },
    imageUrl: '/images/menu/berry-mojito.jpg',
  },
  {
    id: 'rew-sh-discount-75',
    restaurantId: 'rest-saffron-house',
    name: { ar: 'قسيمة خصم 75 ج.م', en: '75 EGP Instant Bill Credit' },
    description: {
      ar: 'خصم فوري بقيمة 75 ج.م يُخصم من إجمالي الفاتورة عند الدفع.',
      en: 'Instant 75 EGP deduction applied directly at checkout.',
    },
    type: 'fixed_discount',
    requiredPoints: 300,
    discountAmount: 75,
    expiresAt: '2027-08-31T23:59:59Z',
    isRepeatable: false,
    status: 'available',
    terms: {
      ar: 'لا يمكن دمجه مع كوبون خصم آخر، صالح لمرة واحدة.',
      en: 'Single-use reward; cannot be stacked with another promo code.',
    },
    imageUrl: '/images/menu/levantine-grill.jpg',
  },
  {
    id: 'rew-sh-percent-20',
    restaurantId: 'rest-saffron-house',
    name: { ar: 'خصم 20% لأعضاء المستوى الذهبي', en: '20% Off Gold Member Reward' },
    description: {
      ar: 'خصم 20% حتى 150 ج.م عند الوصول إلى 800 نقطة.',
      en: '20% off up to 150 EGP once you reach 800 points.',
    },
    type: 'discount_percentage',
    requiredPoints: 800,
    requiredTier: 'gold',
    discountPercent: 20,
    discountAmount: 100,
    expiresAt: '2027-12-31T23:59:59Z',
    isRepeatable: false,
    status: 'locked',
    terms: {
      ar: 'يتطلب الوصول إلى 800 نقطة أو المستوى الذهبي.',
      en: 'Requires 800 points and Gold membership tier.',
    },
    imageUrl: '/images/menu/truffle-burger.jpg',
  },
  {
    id: 'rew-rc-free-coffee',
    restaurantId: 'rest-roast-craft',
    name: { ar: 'سبانش لاتيه مجاني (مكافأة الزيارات)', en: 'Free Signature Spanish Latte' },
    description: {
      ar: 'استمتع بمشروبك الخامس مجانًا من اختيارك.',
      en: 'Enjoy a complimentary Signature Spanish Latte.',
    },
    type: 'free_product',
    requiredPoints: 180,
    discountAmount: 98,
    freeProductId: 'prod-rc-spanish-latte',
    expiresAt: '2027-12-31T23:59:59Z',
    isRepeatable: true,
    status: 'available',
    terms: {
      ar: 'صالح في فرع الشيخ زايد للطلبات داخل الفرع أو الاستلام.',
      en: 'Valid for dine-in and takeaway orders.',
    },
    imageUrl: '/images/menu/spanish-latte.jpg',
  },
];

export const MOCK_LOYALTY_TRANSACTIONS: LoyaltyTransaction[] = [
  {
    id: 'lt-1',
    restaurantId: 'rest-saffron-house',
    type: 'points_earned',
    pointsDelta: 140,
    description: {
      ar: 'نقاط مكتسبة عن الطلب #SH-8412',
      en: 'Points earned from Order #SH-8412',
    },
    orderId: 'ord-demo-8412',
    orderNumber: 'SH-8412',
    createdAt: '2026-12-10T19:45:00Z',
  },
  {
    id: 'lt-2',
    restaurantId: 'rest-saffron-house',
    type: 'points_redeemed',
    pointsDelta: -300,
    description: {
      ar: 'استبدال مكافأة خصم 75 ج.م',
      en: 'Redeemed 75 EGP Bill Credit reward',
    },
    createdAt: '2026-12-02T21:10:00Z',
  },
  {
    id: 'lt-3',
    restaurantId: 'rest-saffron-house',
    type: 'points_earned',
    pointsDelta: 220,
    description: {
      ar: 'نقاط مكتسبة عن الطلب #SH-8390',
      en: 'Points earned from Order #SH-8390',
    },
    orderId: 'ord-demo-8390',
    orderNumber: 'SH-8390',
    createdAt: '2026-11-24T20:15:00Z',
  },
  {
    id: 'lt-4',
    restaurantId: 'rest-roast-craft',
    type: 'points_earned',
    pointsDelta: 90,
    description: {
      ar: 'نقاط عن طلب قهوة ومخبوزات #RC-2201',
      en: 'Points earned from Order #RC-2201',
    },
    createdAt: '2026-12-11T09:20:00Z',
  },
];

export const MOCK_COUPONS: Array<{
  code: string;
  restaurantId: string;
  discountType: 'percentage' | 'fixed';
  value: number;
  maxDiscount?: number;
  minOrderAmount: number;
  expiresAt: string;
  isUsed?: boolean;
}> = [
  {
    code: 'WELCOME15',
    restaurantId: 'rest-saffron-house',
    discountType: 'percentage',
    value: 15,
    maxDiscount: 120,
    minOrderAmount: 200,
    expiresAt: '2027-12-31T23:59:59Z',
  },
  {
    code: 'SAVE50',
    restaurantId: 'rest-saffron-house',
    discountType: 'fixed',
    value: 50,
    minOrderAmount: 300,
    expiresAt: '2027-12-31T23:59:59Z',
  },
  {
    code: 'VIP100',
    restaurantId: 'rest-saffron-house',
    discountType: 'fixed',
    value: 100,
    minOrderAmount: 1000,
    expiresAt: '2027-12-31T23:59:59Z',
  },
  {
    code: 'EXPIRED20',
    restaurantId: 'rest-saffron-house',
    discountType: 'percentage',
    value: 20,
    minOrderAmount: 100,
    expiresAt: '2025-01-01T00:00:00Z',
  },
  {
    code: 'COFFEE10',
    restaurantId: 'rest-roast-craft',
    discountType: 'percentage',
    value: 10,
    maxDiscount: 50,
    minOrderAmount: 120,
    expiresAt: '2027-12-31T23:59:59Z',
  },
];

export const MOCK_INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-demo-8412',
    orderNumber: 'SH-8412',
    restaurantId: 'rest-saffron-house',
    restaurantSlug: 'saffron-house',
    restaurantName: { ar: 'بيت الزعفران', en: 'Saffron House' },
    branchId: 'zamalek',
    branchName: { ar: 'فرع الزمالك', en: 'Zamalek Branch' },
    tableId: 't-04',
    tableNumber: '04',
    orderType: 'dine_in',
    status: 'completed',
    paymentMethod: 'card_at_counter',
    paymentStatus: 'paid',
    customerName: 'كريم منصور',
    customerPhone: '01012345678',
    items: [
      {
        id: 'oi-1',
        productId: 'prod-sh-truffle-burger',
        productName: {
          ar: 'سماش برجر الكمأة المعتق',
          en: 'Black Truffle Wagyu Burger',
        },
        productImage: '/images/menu/truffle-burger.jpg',
        variantId: 'var-single',
        variantName: { ar: 'سنجل (160 جم)', en: 'Single Patty (160g)' },
        addons: [
          {
            groupId: 'grp-doneness',
            groupName: { ar: 'درجة التسوية', en: 'Cooking Temperature' },
            addonId: 'add-med',
            addonName: { ar: 'متوسط (Medium)', en: 'Medium' },
            price: 0,
          },
        ],
        quantity: 1,
        unitPrice: 245,
        totalPrice: 245,
      },
      {
        id: 'oi-2',
        productId: 'prod-sh-berry-mojito',
        productName: {
          ar: 'موهيتو التوت البري والنعناع',
          en: 'Wild Berry & Mint Mojito',
        },
        productImage: '/images/menu/berry-mojito.jpg',
        variantId: 'var-reg',
        variantName: { ar: 'عادي (350 مل)', en: 'Regular (350ml)' },
        addons: [],
        quantity: 2,
        unitPrice: 85,
        totalPrice: 170,
      },
    ],
    summary: {
      subtotal: 415,
      itemDiscounts: 0,
      couponDiscount: 0,
      loyaltyDiscount: 0,
      taxAmount: 58.1,
      taxRate: 14,
      taxLabel: { ar: 'ضريبة القيمة المضافة (14%)', en: 'VAT (14%)' },
      serviceChargeAmount: 49.8,
      serviceChargeRate: 12,
      serviceChargeLabel: { ar: 'رسوم الخدمة (12%)', en: 'Service Charge (12%)' },
      deliveryFee: 0,
      totalAmount: 522.9,
      currencyCode: 'EGP',
      currencySymbol: { ar: 'ج.م', en: 'EGP' },
    },
    estimatedMinutes: 18,
    createdAt: '2026-12-10T19:00:00Z',
    updatedAt: '2026-12-10T19:45:00Z',
    timeline: [
      {
        status: 'pending',
        label: { ar: 'تم إرسال الطلب', en: 'Order Placed' },
        description: { ar: 'استلم النظام طلبك بنجاح', en: 'Order received by system' },
        timestamp: '2026-12-10T19:00:00Z',
        isCompleted: true,
        isCurrent: false,
      },
      {
        status: 'confirmed',
        label: { ar: 'تم تأكيد الطلب', en: 'Order Confirmed' },
        description: { ar: 'وافق المطبخ على تحضير طلبك', en: 'Kitchen confirmed your order' },
        timestamp: '2026-12-10T19:02:00Z',
        isCompleted: true,
        isCurrent: false,
      },
      {
        status: 'preparing',
        label: { ar: 'جاري التحضير', en: 'Preparing Your Order' },
        description: { ar: 'يقوم الطهاة بتجهيز طلبك', en: 'Chefs are crafting your dishes' },
        timestamp: '2026-12-10T19:05:00Z',
        isCompleted: true,
        isCurrent: false,
      },
      {
        status: 'ready',
        label: { ar: 'جاهز للتقديم', en: 'Order Ready' },
        description: { ar: 'الطلب جاهز للخروج للترابيزة', en: 'Ready to be brought out' },
        timestamp: '2026-12-10T19:22:00Z',
        isCompleted: true,
        isCurrent: false,
      },
      {
        status: 'served',
        label: { ar: 'تم التقديم', en: 'Order Served' },
        description: { ar: 'وصل الطلب إلى ترابيزتك', en: 'Delivered to your table' },
        timestamp: '2026-12-10T19:25:00Z',
        isCompleted: true,
        isCurrent: false,
      },
      {
        status: 'completed',
        label: { ar: 'مكتمل', en: 'Completed' },
        description: { ar: 'بالهناء والشفاء!', en: 'Thank you for dining with us!' },
        timestamp: '2026-12-10T19:45:00Z',
        isCompleted: true,
        isCurrent: true,
      },
    ],
    canReorder: true,
    hasReview: false,
    pointsEarned: 140,
  },
];

export const MOCK_INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    restaurantId: 'rest-saffron-house',
    type: 'reward_earned',
    title: {
      ar: 'تم إضافة 140 نقطة ولاء!',
      en: '140 Loyalty Points Earned!',
    },
    description: {
      ar: 'حصلت على نقاط جديدة بعد اكتمال طلبك #SH-8412.',
      en: 'You earned points from your completed order #SH-8412.',
    },
    timestamp: '2026-12-10T19:46:00Z',
    isRead: false,
  },
  {
    id: 'notif-2',
    restaurantId: 'rest-saffron-house',
    type: 'coupon_received',
    title: {
      ar: 'كوبون WELCOME15 متاح لك',
      en: 'Code WELCOME15 is active for you',
    },
    description: {
      ar: 'احصل على خصم 15% عند الطلب بقيمة 200 ج.م فأكثر.',
      en: 'Get 15% off orders above 200 EGP.',
    },
    timestamp: '2026-12-11T12:00:00Z',
    isRead: true,
  },
];
