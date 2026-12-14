import type { Locale } from '@/types';

export interface TranslationDictionary {
  brand: {
    platformName: string;
    platformTagline: string;
    poweredBy: string;
  };
  common: {
    loading: string;
    retry: string;
    back: string;
    backToMenu: string;
    close: string;
    save: string;
    cancel: string;
    confirm: string;
    apply: string;
    remove: string;
    clear: string;
    edit: string;
    viewAll: string;
    search: string;
    required: string;
    optional: string;
    free: string;
    minutes: string;
    calories: string;
    table: string;
    branch: string;
    status: string;
    language: string;
    arabic: string;
    english: string;
    itemsCount: string;
    guest: string;
    verified: string;
    copyCode: string;
    copied: string;
  };
  gateway: {
    heroTitle: string;
    heroSubtitle: string;
    demoBadge: string;
    selectExperience: string;
    scanOrLaunch: string;
    tableBadge: string;
    enterTable: string;
    errorScenariosTitle: string;
    errorScenariosSubtitle: string;
    testInvalidQr: string;
    testRestaurantClosed: string;
    testBranchUnavailable: string;
    testTableNotFound: string;
    testNotFound: string;
    mockNotice: string;
  };
  entry: {
    verifyingQr: string;
    loadingRestaurant: string;
    loadingBranchTable: string;
    loadingMenu: string;
    openingMenu: string;
    tableVerified: string;
    invalidQrTitle: string;
    invalidQrDesc: string;
    restaurantNotFoundTitle: string;
    restaurantNotFoundDesc: string;
    branchUnavailableTitle: string;
    branchUnavailableDesc: string;
    tableNotFoundTitle: string;
    tableNotFoundDesc: string;
    restaurantClosedTitle: string;
    restaurantClosedDesc: string;
    networkErrorTitle: string;
    networkErrorDesc: string;
    returnHome: string;
    browseTakeawayInstead: string;
  };
  header: {
    tableLabel: string;
    takeawayMode: string;
    statusOpen: string;
    statusBusy: string;
    statusClosed: string;
    statusTempClosed: string;
    notifications: string;
    account: string;
    cart: string;
    serviceBell: string;
  };
  nav: {
    menu: string;
    offers: string;
    loyalty: string;
    orders: string;
    profile: string;
    favorites: string;
    rewards: string;
  };
  menu: {
    searchPlaceholder: string;
    clearSearch: string;
    searchResults: string;
    emptySearchTitle: string;
    emptySearchDesc: string;
    allCategories: string;
    featuredTitle: string;
    bestsellersTitle: string;
    offersTitle: string;
    restaurantInfo: string;
    openingHours: string;
    address: string;
    phone: string;
    available: string;
    soldOut: string;
    tempUnavailable: string;
    outOfStock: string;
    addToCart: string;
    customize: string;
    unavailableBtn: string;
    loadMore: string;
    showingCount: string;
    badgeBestseller: string;
    badgePopular: string;
    badgeRecommended: string;
    badgeNew: string;
    badgeOffer: string;
    emptyCategoryTitle: string;
    emptyCategoryDesc: string;
  };
  product: {
    detailsTitle: string;
    description: string;
    ingredients: string;
    allergens: string;
    variants: string;
    chooseOne: string;
    chooseBetween: string;
    upTo: string;
    minRequired: string;
    specialInstructions: string;
    specialInstructionsPlaceholder: string;
    quantity: string;
    addToCart: string;
    updateCart: string;
    addedSuccess: string;
    completeRequiredOptions: string;
    maxSelectionReached: string;
    notFoundTitle: string;
    notFoundDesc: string;
    prepTime: string;
  };
  cart: {
    title: string;
    emptyTitle: string;
    emptyDesc: string;
    browseMenu: string;
    clearCart: string;
    clearCartConfirm: string;
    differentRestaurantTitle: string;
    differentRestaurantDesc: string;
    replaceCart: string;
    keepExisting: string;
    subtotal: string;
    itemDiscounts: string;
    couponDiscount: string;
    loyaltyDiscount: string;
    tax: string;
    serviceCharge: string;
    deliveryFee: string;
    total: string;
    proceedToCheckout: string;
    reviewCart: string;
    viewCart: string;
    priceWarning: string;
    unavailableWarning: string;
    sessionNote: string;
    notesPrefix: string;
    editItem: string;
    removeItem: string;
  };
  checkout: {
    title: string;
    orderType: string;
    dineIn: string;
    takeaway: string;
    delivery: string;
    dineInTableLinked: string;
    customerInfo: string;
    guestBadge: string;
    signInPrompt: string;
    fullName: string;
    fullNamePlaceholder: string;
    phoneNumber: string;
    phonePlaceholder: string;
    emailOptional: string;
    emailPlaceholder: string;
    deliveryAddress: string;
    deliveryAddressPlaceholder: string;
    orderNotes: string;
    orderNotesPlaceholder: string;
    paymentMethod: string;
    cash: string;
    cashDesc: string;
    cardAtCounter: string;
    cardAtCounterDesc: string;
    onlinePayment: string;
    onlinePaymentDesc: string;
    onlinePaymentNotice: string;
    couponTitle: string;
    couponPlaceholder: string;
    applyCoupon: string;
    removeCoupon: string;
    couponApplied: string;
    loyaltyRewardTitle: string;
    selectRewardPlaceholder: string;
    noEligibleRewards: string;
    applyReward: string;
    removeReward: string;
    orderSummary: string;
    placeOrder: string;
    placingOrder: string;
    validationNameRequired: string;
    validationPhoneInvalid: string;
    validationEmailInvalid: string;
    validationAddressRequired: string;
    submissionFailedTitle: string;
    submissionFailedDesc: string;
    retryOrder: string;
    mockOrderNotice: string;
  };
  order: {
    confirmationTitle: string;
    confirmationSubtitle: string;
    orderNumber: string;
    liveTrackingBadge: string;
    realtimeConnected: string;
    estimatedTime: string;
    tableNumber: string;
    paymentStatus: string;
    orderTime: string;
    orderItems: string;
    statusPending: string;
    statusConfirmed: string;
    statusPreparing: string;
    statusReady: string;
    statusServed: string;
    statusCompleted: string;
    statusRejected: string;
    statusCancelled: string;
    paymentPending: string;
    paymentPaid: string;
    paymentFailed: string;
    paymentRefunded: string;
    paymentAtCounter: string;
    rejectedBannerTitle: string;
    cancelledBannerTitle: string;
    contactRestaurant: string;
    requestAssistance: string;
    requestBill: string;
    reorder: string;
    rateOrder: string;
    reviewedAlready: string;
    notFoundTitle: string;
    notFoundDesc: string;
    simulateAdvanceHint: string;
  };
  account: {
    loginTitle: string;
    loginSubtitle: string;
    signUpTitle: string;
    otpTitle: string;
    otpSubtitle: string;
    phoneLabel: string;
    nameLabel: string;
    emailLabel: string;
    sendOtp: string;
    verifyOtp: string;
    resendOtp: string;
    demoOtpHint: string;
    continueAsGuest: string;
    switchToSignUp: string;
    switchToLogin: string;
    logout: string;
    profileTitle: string;
    editProfile: string;
    profileUpdated: string;
    preferredLanguage: string;
    orderHistory: string;
    noOrdersTitle: string;
    noOrdersDesc: string;
    favoritesTitle: string;
    noFavoritesTitle: string;
    noFavoritesDesc: string;
    reorderSuccess: string;
    reorderPartialWarning: string;
    reorderUnavailableError: string;
    viewDetails: string;
    addToFavorites: string;
    removeFromFavorites: string;
    authRequiredTitle: string;
    authRequiredDesc: string;
    notificationsTitle: string;
    markAllRead: string;
    noNotifications: string;
  };
  loyalty: {
    title: string;
    subtitle: string;
    independentNote: string;
    pointsBalance: string;
    currentPoints: string;
    totalEarned: string;
    redeemedPoints: string;
    conversionRate: string;
    visitsTitle: string;
    visitsProgress: string;
    remainingVisits: string;
    visitRewardLabel: string;
    visitOrderLabel: string;
    tierTitle: string;
    currentTier: string;
    nextTier: string;
    pointsToNextTier: string;
    tierPerks: string;
    maxTierReached: string;
    rewardsTitle: string;
    rewardsSubtitle: string;
    redeemNow: string;
    redeemed: string;
    locked: string;
    expired: string;
    useInCheckout: string;
    pointsRequired: string;
    expiresOn: string;
    termsLabel: string;
    historyTitle: string;
    noHistory: string;
    txEarned: string;
    txRedeemed: string;
    txClaimed: string;
    txExpired: string;
    txAdjustment: string;
    redeemSuccessTitle: string;
    redeemFailedTitle: string;
  };
  services: {
    title: string;
    subtitle: string;
    callWaiter: string;
    callWaiterDesc: string;
    requestBill: string;
    requestBillDesc: string;
    requestAssistance: string;
    requestAssistanceDesc: string;
    optionalNote: string;
    notePlaceholder: string;
    sendRequest: string;
    requestSent: string;
    cooldownActive: string;
    tableInfoTitle: string;
    ratingTitle: string;
    ratingSubtitle: string;
    overallRating: string;
    foodRating: string;
    serviceRating: string;
    reviewComment: string;
    reviewPlaceholder: string;
    submitReview: string;
    reviewSuccess: string;
  };
  offers: {
    title: string;
    subtitle: string;
    emptyTitle: string;
    emptyDesc: string;
    expiresAt: string;
    terms: string;
    applyCode: string;
    orderItem: string;
    typePercentage: string;
    typeFixed: string;
    typeBogo: string;
    typeCombo: string;
    typeLimited: string;
    typeFeatured: string;
  };
}

export const dictionaries: Record<Locale, TranslationDictionary> = {
  ar: {
    brand: {
      platformName: 'Qrevo',
      platformTagline: 'منصة الطلب الذكي والتجربة الرقمية للمطاعم والكافيهات',
      poweredBy: 'مدعوم بواسطة Qrevo SaaS',
    },
    common: {
      loading: 'جاري التحميل...',
      retry: 'إعادة المحاولة',
      back: 'رجوع',
      backToMenu: 'العودة إلى المنيو',
      close: 'إغلاق',
      save: 'حفظ',
      cancel: 'إلغاء',
      confirm: 'تأكيد',
      apply: 'تطبيق',
      remove: 'إزالة',
      clear: 'مسح',
      edit: 'تعديل',
      viewAll: 'عرض الكل',
      search: 'بحث',
      required: 'إجباري',
      optional: 'اختياري',
      free: 'مجاني',
      minutes: 'دقيقة',
      calories: 'سعرة',
      table: 'ترابيزة',
      branch: 'فرع',
      status: 'الحالة',
      language: 'اللغة',
      arabic: 'العربية',
      english: 'English',
      itemsCount: 'منتج',
      guest: 'زائر',
      verified: 'موثق',
      copyCode: 'نسخ الكود',
      copied: 'تم النسخ',
    },
    gateway: {
      heroTitle: 'تجربة طلب رقمية متكاملة من الترابيزة حتى التقديم',
      heroSubtitle:
        'استعرض تجربة العميل الكاملة عبر علامات تجارية متعددة بهويات بصرية مختلفة، مع تخصيص المنتجات، السلة الذكية، تتبع الطلب لحظيًا، وبرنامج الولاء.',
      demoBadge: 'واجهة العميل التفاعلية • محاكاة QR',
      selectExperience: 'اختر تجربة مطعم لمسح QR والدخول للترابيزة',
      scanOrLaunch: 'افتح تجربة العميل',
      tableBadge: 'ترابيزة',
      enterTable: 'دخول للترابيزة',
      errorScenariosTitle: 'اختبار حالات الخطأ وإدارة الجلسات',
      errorScenariosSubtitle:
        'تحقق من معالجة الواجهة لجميع حالات الفشل الواقعية دون شاشة بيضاء',
      testInvalidQr: 'QR غير صالح / منتهي',
      testRestaurantClosed: 'مطعم مغلق مؤقتًا',
      testBranchUnavailable: 'فرع غير متاح حاليًا',
      testTableNotFound: 'ترابيزة غير موجودة',
      testNotFound: 'مطعم غير موجود',
      mockNotice:
        'تعمل الواجهة حاليًا عبر طبقة خدمات تجريبية (Mock Services) جاهزة للربط الفوري مع Backend API حقيقي.',
    },
    entry: {
      verifyingQr: 'جاري التحقق من رمز QR...',
      loadingRestaurant: 'جاري تحميل بيانات المطعم وهويته البصرية...',
      loadingBranchTable: 'جاري ربط جلسة الفرع والترابيزة...',
      loadingMenu: 'جاري تجهيز المنيو الرقمي...',
      openingMenu: 'افتح المنيو الآن',
      tableVerified: 'تم التحقق من جلستك بنجاح',
      invalidQrTitle: 'رمز QR غير صالح',
      invalidQrDesc:
        'تعذر التحقق من صلاحية رمز QR المرتبط بهذه الجلسة. يرجى مسح الرمز الموجود على الترابيزة مرة أخرى أو طلب مساعدة الموظف.',
      restaurantNotFoundTitle: 'المطعم غير موجود',
      restaurantNotFoundDesc:
        'الرابط الذي تحاول فتحه لا يرتبط بأي مطعم نشط على المنصة. تأكد من صحة الرابط أو امسح رمز QR الصحيح.',
      branchUnavailableTitle: 'الفرع غير متاح حاليًا',
      branchUnavailableDesc:
        'هذا الفرع متوقف مؤقتًا عن استقبال الطلبات الرقمية. يمكنك المحاولة لاحقًا أو التواصل مع فريق الخدمة.',
      tableNotFoundTitle: 'الترابيزة غير مسجلة',
      tableNotFoundDesc:
        'لم يتم العثور على بيانات هذه الترابيزة ضمن الفرع المحدد. تأكد من مسح رمز QR الخاص بترابيزتك.',
      restaurantClosedTitle: 'المطعم مغلق مؤقتًا',
      restaurantClosedDesc:
        'نعتذر، المطعم مغلق حاليًا ولا يستقبل طلبات جديدة في الوقت الراهن.',
      networkErrorTitle: 'مشكلة في الاتصال بالشبكة',
      networkErrorDesc:
        'تعذر الاتصال بالخادم للتحقق من بيانات الجلسة. تحقق من اتصال الإنترنت وأعد المحاولة.',
      returnHome: 'العودة لبوابة المطاعم',
      browseTakeawayInstead: 'استعراض المنيو كاستلام من الفرع',
    },
    header: {
      tableLabel: 'ترابيزة',
      takeawayMode: 'طلب استلام',
      statusOpen: 'مفتوح الآن',
      statusBusy: 'مزدحم قليلًا',
      statusClosed: 'مغلق',
      statusTempClosed: 'مغلق مؤقتًا',
      notifications: 'الإشعارات',
      account: 'حسابي',
      cart: 'السلة',
      serviceBell: 'طلب خدمة',
    },
    nav: {
      menu: 'المنيو',
      offers: 'العروض',
      loyalty: 'الولاء',
      orders: 'طلباتي',
      profile: 'حسابي',
      favorites: 'المفضلة',
      rewards: 'المكافآت',
    },
    menu: {
      searchPlaceholder: 'ابحث عن طبق، مشروب، أو مكون...',
      clearSearch: 'مسح البحث',
      searchResults: 'نتائج البحث',
      emptySearchTitle: 'لم نجد نتائج مطابقة',
      emptySearchDesc: 'جرب البحث بكلمة مختلفة أو تصفح أقسام المنيو المتاحة.',
      allCategories: 'الكل',
      featuredTitle: 'الأصناف المميزة',
      bestsellersTitle: 'الأكثر طلبًا',
      offersTitle: 'عروض وخصومات نشطة',
      restaurantInfo: 'معلومات المطعم والفرع',
      openingHours: 'ساعات العمل',
      address: 'العنوان',
      phone: 'الهاتف',
      available: 'متاح',
      soldOut: 'نفذت الكمية',
      tempUnavailable: 'غير متاح مؤقتًا',
      outOfStock: 'غير متوفر',
      addToCart: 'أضف للسلة',
      customize: 'تخصيص',
      unavailableBtn: 'غير متاح',
      loadMore: 'عرض المزيد من الأصناف',
      showingCount: 'عرض',
      badgeBestseller: 'الأكثر مبيعًا',
      badgePopular: 'شائع',
      badgeRecommended: 'موصى به',
      badgeNew: 'جديد',
      badgeOffer: 'عرض خاص',
      emptyCategoryTitle: 'لا توجد أصناف في هذا القسم',
      emptyCategoryDesc: 'اختر قسمًا آخر لاستعراض باقي أصناف المنيو.',
    },
    product: {
      detailsTitle: 'تفاصيل وتخصيص الصنف',
      description: 'الوصف',
      ingredients: 'المكونات',
      allergens: 'معلومات الحساسية',
      variants: 'الحجم / الاختيار الأساسي',
      chooseOne: 'اختر خيارًا واحدًا',
      chooseBetween: 'اختر من',
      upTo: 'حتى',
      minRequired: 'الحد الأدنى',
      specialInstructions: 'ملاحظات خاصة للمطبخ',
      specialInstructionsPlaceholder: 'مثال: بدون بصل، صوص جانبي، تسوية زيادة...',
      quantity: 'الكمية',
      addToCart: 'إضافة إلى السلة',
      updateCart: 'تحديث الصنف في السلة',
      addedSuccess: 'تمت إضافة الصنف إلى السلة بنجاح',
      completeRequiredOptions: 'يرجى استكمال الخيارات الإجبارية قبل الإضافة',
      maxSelectionReached: 'وصلت للحد الأقصى المسموح به في هذا القسم',
      notFoundTitle: 'الصنف غير موجود',
      notFoundDesc: 'تعذر العثور على هذا المنتج في منيو المطعم الحالي.',
      prepTime: 'وقت التحضير',
    },
    cart: {
      title: 'سلة الطلب',
      emptyTitle: 'سلتك فارغة حاليًا',
      emptyDesc: 'ابدأ باستعراض المنيو وإضافة أطباقك ومشروباتك المفضلة.',
      browseMenu: 'استعراض المنيو',
      clearCart: 'إفراغ السلة',
      clearCartConfirm: 'هل تريد إزالة جميع الأصناف من السلة؟',
      differentRestaurantTitle: 'السلة تحتوي على طلب من مطعم آخر',
      differentRestaurantDesc:
        'لا يمكن جمع منتجات من مطعمين مختلفين في طلب واحد. هل تريد استبدال السلة الحالية؟',
      replaceCart: 'استبدال السلة وإضافة الصنف',
      keepExisting: 'الإبقاء على السلة الحالية',
      subtotal: 'المجموع الفرعي',
      itemDiscounts: 'خصومات الأصناف',
      couponDiscount: 'خصم الكوبون',
      loyaltyDiscount: 'خصم مكافأة الولاء',
      tax: 'الضريبة',
      serviceCharge: 'رسوم الخدمة',
      deliveryFee: 'رسوم التوصيل',
      total: 'الإجمالي النهائي',
      proceedToCheckout: 'متابعة لإتمام الطلب',
      reviewCart: 'مراجعة السلة',
      viewCart: 'عرض السلة',
      priceWarning: 'تم تحديث سعر أحد الأصناف وفقًا لبيانات المطعم الحالية.',
      unavailableWarning: 'أصبح أحد الأصناف في السلة غير متاح، يرجى إزالته قبل المتابعة.',
      sessionNote: 'مرتبطة بجلسة الطلب الحالية ويتم التحقق من الأسعار عبر الخادم.',
      notesPrefix: 'ملاحظة:',
      editItem: 'تعديل الخيارات',
      removeItem: 'حذف',
    },
    checkout: {
      title: 'إتمام الطلب',
      orderType: 'نوع الطلب',
      dineIn: 'داخل المطعم (Dine In)',
      takeaway: 'استلام من الفرع (Takeaway)',
      delivery: 'توصيل (Delivery)',
      dineInTableLinked: 'سيتم ربط الطلب تلقائيًا بالترابيزة والفرع النشطين',
      customerInfo: 'بيانات العميل',
      guestBadge: 'طلب كزائر',
      signInPrompt: 'سجل الدخول لحفظ نقاط الولاء وسجل الطلبات',
      fullName: 'الاسم الكامل',
      fullNamePlaceholder: 'أدخل اسمك',
      phoneNumber: 'رقم الموبايل',
      phonePlaceholder: '01xxxxxxxxx',
      emailOptional: 'البريد الإلكتروني (اختياري)',
      emailPlaceholder: 'name@example.com',
      deliveryAddress: 'عنوان التوصيل',
      deliveryAddressPlaceholder: 'المنطقة، الشارع، رقم العمارة والشقة...',
      orderNotes: 'ملاحظات عامة للطلب',
      orderNotesPlaceholder: 'أي تعليمات إضافية للطلب...',
      paymentMethod: 'طريقة الدفع',
      cash: 'نقدًا (Cash)',
      cashDesc: 'الدفع نقدًا عند الترابيزة أو الكاشير',
      cardAtCounter: 'بطاقة بنكية عند الكاشير',
      cardAtCounterDesc: 'الدفع عبر ماكينة الدفع الإلكترونية في الفرع',
      onlinePayment: 'دفع إلكتروني (Online Payment)',
      onlinePaymentDesc: 'جاهز للربط مع مزود الدفع المعتمد في الخادم',
      onlinePaymentNotice:
        'ملاحظة: الدفع الإلكتروني مُجهز للتكامل مع بوابة الدفع في Backend ولا يتم خصم مبالغ حقيقية في وضع المحاكاة.',
      couponTitle: 'كود الخصم (كوبون)',
      couponPlaceholder: 'أدخل كود مثل WELCOME15',
      applyCoupon: 'تطبيق',
      removeCoupon: 'إزالة الكوبون',
      couponApplied: 'تم تطبيق الكوبون بنجاح',
      loyaltyRewardTitle: 'استخدام مكافأة ولاء',
      selectRewardPlaceholder: 'اختر مكافأة متاحة لتطبيقها على الطلب',
      noEligibleRewards: 'لا توجد مكافآت مؤهلة حاليًا — اكسب نقاطًا من طلباتك',
      applyReward: 'تطبيق المكافأة',
      removeReward: 'إزالة المكافأة',
      orderSummary: 'ملخص الطلب',
      placeOrder: 'تأكيد وإرسال الطلب',
      placingOrder: 'جاري إرسال الطلب والتحقق من الخادم...',
      validationNameRequired: 'الاسم مطلوب (حرفان على الأقل)',
      validationPhoneInvalid: 'يرجى إدخال رقم موبايل صحيح',
      validationEmailInvalid: 'صيغة البريد الإلكتروني غير صحيحة',
      validationAddressRequired: 'عنوان التوصيل مطلوب لطلبات التوصيل',
      submissionFailedTitle: 'تعذر إرسال الطلب',
      submissionFailedDesc:
        'حدث انقطاع في الاتصال بالخادم. لم يتم إنشاء طلب مكرر — يمكنك إعادة المحاولة بأمان.',
      retryOrder: 'إعادة إرسال الطلب',
      mockOrderNotice: 'تم تسجيل الطلب في وضع المحاكاة (Mock) دون إرساله لمطعم حقيقي.',
    },
    order: {
      confirmationTitle: 'تم استلام طلبك بنجاح!',
      confirmationSubtitle: 'يمكنك متابعة حالة تجهيز الطلب لحظيًا من هذه الصفحة.',
      orderNumber: 'رقم الطلب',
      liveTrackingBadge: 'تحديث لحظي',
      realtimeConnected: 'متصل بقناة التحديثات المباشرة',
      estimatedTime: 'الوقت المتوقع',
      tableNumber: 'رقم الترابيزة',
      paymentStatus: 'حالة الدفع',
      orderTime: 'وقت الطلب',
      orderItems: 'تفاصيل الأصناف',
      statusPending: 'قيد المراجعة',
      statusConfirmed: 'تم تأكيد الطلب',
      statusPreparing: 'جاري التحضير',
      statusReady: 'جاهز للتقديم',
      statusServed: 'تم التقديم',
      statusCompleted: 'مكتمل',
      statusRejected: 'مرفوض',
      statusCancelled: 'ملغي',
      paymentPending: 'بانتظار الدفع',
      paymentPaid: 'مدفوع',
      paymentFailed: 'فشل الدفع',
      paymentRefunded: 'مسترد',
      paymentAtCounter: 'الدفع في الفرع',
      rejectedBannerTitle: 'تم رفض الطلب من المطعم',
      cancelledBannerTitle: 'تم إلغاء الطلب',
      contactRestaurant: 'الاتصال بالمطعم',
      requestAssistance: 'طلب مساعدة',
      requestBill: 'طلب الحساب',
      reorder: 'إعادة الطلب',
      rateOrder: 'تقييم التجربة',
      reviewedAlready: 'تم إرسال تقييمك — شكرًا لك!',
      notFoundTitle: 'الطلب غير موجود',
      notFoundDesc: 'لم نتمكن من العثور على تفاصيل هذا الطلب.',
      simulateAdvanceHint: 'محاكاة تحديث الحالة من الخادم (للمعاينة)',
    },
    account: {
      loginTitle: 'تسجيل الدخول عبر رقم الموبايل',
      loginSubtitle: 'سجل دخولك لمتابعة طلباتك ونقاط الولاء والمفضلة بسهولة.',
      signUpTitle: 'إنشاء حساب عميل جديد',
      otpTitle: 'التحقق من رمز OTP',
      otpSubtitle: 'أدخل رمز التحقق المرسل إلى رقم موبايلك',
      phoneLabel: 'رقم الموبايل',
      nameLabel: 'الاسم الكامل',
      emailLabel: 'البريد الإلكتروني (اختياري)',
      sendOtp: 'إرسال رمز التحقق',
      verifyOtp: 'تأكيد الرمز والدخول',
      resendOtp: 'إعادة إرسال الرمز',
      demoOtpHint: 'رمز التحقق التجريبي للمعاينة: 1234',
      continueAsGuest: 'المتابعة كزائر',
      switchToSignUp: 'ليس لديك حساب؟ أنشئ حسابًا',
      switchToLogin: 'لديك حساب بالفعل؟ سجل الدخول',
      logout: 'تسجيل الخروج',
      profileTitle: 'حسابي والملف الشخصي',
      editProfile: 'تحديث البيانات',
      profileUpdated: 'تم تحديث بيانات حسابك بنجاح',
      preferredLanguage: 'اللغة المفضلة',
      orderHistory: 'سجل الطلبات السابقة',
      noOrdersTitle: 'لا توجد طلبات سابقة',
      noOrdersDesc: 'ستظهر جميع طلباتك المكتملة والحالية هنا لسهولة إعادة الطلب.',
      favoritesTitle: 'الأصناف المفضلة',
      noFavoritesTitle: 'قائمة المفضلة فارغة',
      noFavoritesDesc: 'اضغط على أيقونة القلب بجانب أي صنف لحفظه هنا.',
      reorderSuccess: 'تمت إضافة أصناف الطلب السابق إلى سلتك',
      reorderPartialWarning: 'تمت إضافة الأصناف المتاحة فقط؛ بعض الأصناف لم تعد متوفرة.',
      reorderUnavailableError: 'جميع أصناف هذا الطلب غير متاحة حاليًا.',
      viewDetails: 'عرض التفاصيل',
      addToFavorites: 'إضافة للمفضلة',
      removeFromFavorites: 'إزالة من المفضلة',
      authRequiredTitle: 'سجل الدخول للوصول لحسابك',
      authRequiredDesc: 'احفظ نقاط الولاء، استعرض سجل طلباتك، وأعد الطلب بضغطة واحدة.',
      notificationsTitle: 'الإشعارات',
      markAllRead: 'تحديد الكل كمقروء',
      noNotifications: 'لا توجد إشعارات جديدة حاليًا',
    },
    loyalty: {
      title: 'برنامج الولاء والمكافآت',
      subtitle: 'اجمع النقاط والزيارات مع كل طلب مؤهل واحصل على مكافآت حصرية.',
      independentNote: 'نقاط هذا البرنامج خاصة بهذا المطعم فقط ولا تُدمج مع مطاعم أخرى.',
      pointsBalance: 'رصيد النقاط',
      currentPoints: 'النقاط الحالية',
      totalEarned: 'إجمالي النقاط المكتسبة',
      redeemedPoints: 'النقاط المستبدلة',
      conversionRate: 'معدل الاحتساب',
      visitsTitle: 'بطاقة الزيارات',
      visitsProgress: 'تقدم الزيارات المؤهلة',
      remainingVisits: 'زيارات متبقية للمكافأة',
      visitRewardLabel: 'المكافأة المستحقة',
      visitOrderLabel: 'طلب',
      tierTitle: 'مستوى العضوية',
      currentTier: 'المستوى الحالي',
      nextTier: 'المستوى التالي',
      pointsToNextTier: 'نقطة متبقية للترقية',
      tierPerks: 'مزايا المستوى',
      maxTierReached: 'أنت في أعلى مستوى عضوية متاح!',
      rewardsTitle: 'المكافآت المتاحة',
      rewardsSubtitle: 'استبدل نقاطك أو استحقاقك بمكافآت معتمدة من المطعم.',
      redeemNow: 'استبدال المكافأة',
      redeemed: 'تم الاستبدال',
      locked: 'غير مؤهل بعد',
      expired: 'منتهية الصلاحية',
      useInCheckout: 'تطبيق في السلة',
      pointsRequired: 'نقطة مطلوبة',
      expiresOn: 'تنتهي في',
      termsLabel: 'الشروط:',
      historyTitle: 'سجل عمليات النقاط والولاء',
      noHistory: 'لا توجد حركات مسجلة في سجل الولاء بعد.',
      txEarned: 'نقاط مكتسبة',
      txRedeemed: 'نقاط مستبدلة',
      txClaimed: 'مكافأة مستخدمة',
      txExpired: 'نقاط منتهية',
      txAdjustment: 'تعديل رصيد',
      redeemSuccessTitle: 'تم تأكيد استبدال المكافأة من الخادم',
      redeemFailedTitle: 'تعذر استبدال المكافأة',
    },
    services: {
      title: 'خدمات الترابيزة والمساعدة',
      subtitle: 'تواصل مباشرة مع فريق الخدمة في المطعم',
      callWaiter: 'نداء النادل (Call Waiter)',
      callWaiterDesc: 'طلب حضور أحد موظفي الضيافة إلى ترابيزتك',
      requestBill: 'طلب الحساب (Request Bill)',
      requestBillDesc: 'تجهيز الفاتورة وإحضارها للترابيزة',
      requestAssistance: 'طلب مساعدة عامة',
      requestAssistanceDesc: 'طلب مناديل، أدوات طعام، أو استفسار سريع',
      optionalNote: 'ملاحظة سريعة (اختياري)',
      notePlaceholder: 'مثال: نحتاج قائمة أطفال أو ماء إضافي...',
      sendRequest: 'إرسال الطلب',
      requestSent: 'تم إرسال طلبك لفريق الخدمة وسيتم الرد عليك قريبًا.',
      cooldownActive: 'تم إرسال طلب مشابه قبل قليل. يمكنك الإرسال مجددًا بعد',
      tableInfoTitle: 'معلومات الجلسة والترابيزة',
      ratingTitle: 'تقييم الطلب والخدمة',
      ratingSubtitle: 'رأيك يساعد المطعم على تقديم تجربة أفضل',
      overallRating: 'التقييم العام',
      foodRating: 'جودة الطعام',
      serviceRating: 'مستوى الخدمة',
      reviewComment: 'تعليقك (اختياري)',
      reviewPlaceholder: 'شاركنا تجربتك حول الطعم والسرعة والخدمة...',
      submitReview: 'إرسال التقييم',
      reviewSuccess: 'شكرًا لك! تم تسجيل تقييمك للطلب بنجاح.',
    },
    offers: {
      title: 'العروض والخصومات الحالية',
      subtitle: 'عروض حصرية متاحة للطلب الآن — تُعرض فقط العروض السارية',
      emptyTitle: 'لا توجد عروض نشطة حاليًا',
      emptyDesc: 'تابعنا لاحقًا أو تفقد برنامج الولاء للحصول على خصومات.',
      expiresAt: 'يسري حتى',
      terms: 'الشروط:',
      applyCode: 'استخدم الكود',
      orderItem: 'اطلب العرض',
      typePercentage: 'خصم نسبة',
      typeFixed: 'خصم ثابت',
      typeBogo: '1+1 مجانًا',
      typeCombo: 'كومبو',
      typeLimited: 'لفترة محدودة',
      typeFeatured: 'عرض مميز',
    },
  },
  en: {
    brand: {
      platformName: 'Qrevo',
      platformTagline: 'Integrated Digital Table Ordering & Loyalty Platform',
      poweredBy: 'Powered by Qrevo SaaS',
    },
    common: {
      loading: 'Loading...',
      retry: 'Try Again',
      back: 'Back',
      backToMenu: 'Back to Menu',
      close: 'Close',
      save: 'Save',
      cancel: 'Cancel',
      confirm: 'Confirm',
      apply: 'Apply',
      remove: 'Remove',
      clear: 'Clear',
      edit: 'Edit',
      viewAll: 'View All',
      search: 'Search',
      required: 'Required',
      optional: 'Optional',
      free: 'Free',
      minutes: 'min',
      calories: 'kcal',
      table: 'Table',
      branch: 'Branch',
      status: 'Status',
      language: 'Language',
      arabic: 'العربية',
      english: 'English',
      itemsCount: 'items',
      guest: 'Guest',
      verified: 'Verified',
      copyCode: 'Copy Code',
      copied: 'Copied',
    },
    gateway: {
      heroTitle: 'Seamless Digital Dining From Table Scan to Live Tracking',
      heroSubtitle:
        'Explore the complete customer experience across multi-tenant restaurant brands with dynamic themes, rich customization, smart cart validation, live order tracking, and loyalty.',
      demoBadge: 'Customer Experience • QR Simulation',
      selectExperience: 'Choose a restaurant & table QR experience to launch',
      scanOrLaunch: 'Launch Customer View',
      tableBadge: 'Table',
      enterTable: 'Enter Table',
      errorScenariosTitle: 'Edge-Case & QR Session Resilience Tests',
      errorScenariosSubtitle:
        'Verify graceful handling of every error scenario without blank screens',
      testInvalidQr: 'Invalid / Expired QR',
      testRestaurantClosed: 'Temporarily Closed',
      testBranchUnavailable: 'Branch Unavailable',
      testTableNotFound: 'Table Not Found',
      testNotFound: 'Restaurant Not Found',
      mockNotice:
        'Currently running on structured Mock Services ready for seamless backend API connection.',
    },
    entry: {
      verifyingQr: 'Verifying QR code...',
      loadingRestaurant: 'Loading restaurant profile & brand theme...',
      loadingBranchTable: 'Binding branch and table session...',
      loadingMenu: 'Preparing digital menu...',
      openingMenu: 'Open Menu Now',
      tableVerified: 'Your table session is verified',
      invalidQrTitle: 'Invalid QR Code',
      invalidQrDesc:
        'We could not verify the QR token for this session. Please scan the code on your table again or ask staff for assistance.',
      restaurantNotFoundTitle: 'Restaurant Not Found',
      restaurantNotFoundDesc:
        'The link you opened does not match any active restaurant. Please check the URL or scan a valid table QR code.',
      branchUnavailableTitle: 'Branch Currently Unavailable',
      branchUnavailableDesc:
        'This branch has paused digital ordering right now. Please try again later or speak with our staff.',
      tableNotFoundTitle: 'Table Not Found',
      tableNotFoundDesc:
        'We could not find this table in the selected branch. Please verify you scanned your own table QR code.',
      restaurantClosedTitle: 'Restaurant Temporarily Closed',
      restaurantClosedDesc:
        'Sorry, this restaurant is currently closed and not accepting new orders at the moment.',
      networkErrorTitle: 'Network Connection Issue',
      networkErrorDesc:
        'Could not reach the server to verify your session. Please check your internet connection and try again.',
      returnHome: 'Back to Demo Gateway',
      browseTakeawayInstead: 'Browse Menu for Takeaway',
    },
    header: {
      tableLabel: 'Table',
      takeawayMode: 'Takeaway',
      statusOpen: 'Open Now',
      statusBusy: 'Busy',
      statusClosed: 'Closed',
      statusTempClosed: 'Temp. Closed',
      notifications: 'Notifications',
      account: 'Account',
      cart: 'Cart',
      serviceBell: 'Table Service',
    },
    nav: {
      menu: 'Menu',
      offers: 'Offers',
      loyalty: 'Loyalty',
      orders: 'Orders',
      profile: 'Profile',
      favorites: 'Favorites',
      rewards: 'Rewards',
    },
    menu: {
      searchPlaceholder: 'Search dishes, drinks, or ingredients...',
      clearSearch: 'Clear search',
      searchResults: 'Search Results',
      emptySearchTitle: 'No matching items found',
      emptySearchDesc: 'Try a different keyword or browse the menu categories.',
      allCategories: 'All',
      featuredTitle: 'Featured Picks',
      bestsellersTitle: 'Best Sellers',
      offersTitle: 'Active Offers & Deals',
      restaurantInfo: 'Restaurant & Branch Info',
      openingHours: 'Opening Hours',
      address: 'Address',
      phone: 'Phone',
      available: 'Available',
      soldOut: 'Sold Out',
      tempUnavailable: 'Temp. Unavailable',
      outOfStock: 'Out of Stock',
      addToCart: 'Add',
      customize: 'Customize',
      unavailableBtn: 'Unavailable',
      loadMore: 'Load More Items',
      showingCount: 'Showing',
      badgeBestseller: 'Bestseller',
      badgePopular: 'Popular',
      badgeRecommended: 'Recommended',
      badgeNew: 'New',
      badgeOffer: 'Special Offer',
      emptyCategoryTitle: 'No items in this category',
      emptyCategoryDesc: 'Select another category to explore more items.',
    },
    product: {
      detailsTitle: 'Item Details & Customization',
      description: 'Description',
      ingredients: 'Ingredients',
      allergens: 'Allergen Information',
      variants: 'Size / Base Option',
      chooseOne: 'Choose 1',
      chooseBetween: 'Choose',
      upTo: 'up to',
      minRequired: 'Minimum',
      specialInstructions: 'Special Kitchen Instructions',
      specialInstructionsPlaceholder: 'e.g. No onions, sauce on the side, well done...',
      quantity: 'Quantity',
      addToCart: 'Add to Cart',
      updateCart: 'Update Cart Item',
      addedSuccess: 'Added item to your cart',
      completeRequiredOptions: 'Please complete all required selections first',
      maxSelectionReached: 'Maximum selection limit reached for this group',
      notFoundTitle: 'Product Not Found',
      notFoundDesc: 'We could not find this item on the current restaurant menu.',
      prepTime: 'Prep time',
    },
    cart: {
      title: 'Your Cart',
      emptyTitle: 'Your cart is empty',
      emptyDesc: 'Explore the menu and add your favorite dishes and beverages.',
      browseMenu: 'Browse Menu',
      clearCart: 'Clear Cart',
      clearCartConfirm: 'Remove all items from your cart?',
      differentRestaurantTitle: 'Cart contains items from another restaurant',
      differentRestaurantDesc:
        'You cannot mix items from two restaurants in one cart. Replace your current cart?',
      replaceCart: 'Replace Cart & Add',
      keepExisting: 'Keep Current Cart',
      subtotal: 'Subtotal',
      itemDiscounts: 'Item Discounts',
      couponDiscount: 'Coupon Discount',
      loyaltyDiscount: 'Loyalty Reward Discount',
      tax: 'Tax',
      serviceCharge: 'Service Charge',
      deliveryFee: 'Delivery Fee',
      total: 'Total Amount',
      proceedToCheckout: 'Proceed to Checkout',
      reviewCart: 'Review Cart',
      viewCart: 'View Cart',
      priceWarning: 'Item pricing was updated to match current restaurant rates.',
      unavailableWarning: 'An item in your cart became unavailable. Please remove it to continue.',
      sessionNote: 'Linked to your active session with server-verified pricing.',
      notesPrefix: 'Note:',
      editItem: 'Edit Options',
      removeItem: 'Remove',
    },
    checkout: {
      title: 'Checkout',
      orderType: 'Order Type',
      dineIn: 'Dine In',
      takeaway: 'Takeaway',
      delivery: 'Delivery',
      dineInTableLinked: 'Automatically linked to your active table and branch',
      customerInfo: 'Customer Information',
      guestBadge: 'Guest Checkout',
      signInPrompt: 'Sign in to earn loyalty points and save order history',
      fullName: 'Full Name',
      fullNamePlaceholder: 'Enter your name',
      phoneNumber: 'Phone Number',
      phonePlaceholder: '01xxxxxxxxx',
      emailOptional: 'Email (Optional)',
      emailPlaceholder: 'name@example.com',
      deliveryAddress: 'Delivery Address',
      deliveryAddressPlaceholder: 'Street, building, floor, apartment...',
      orderNotes: 'Order Notes',
      orderNotesPlaceholder: 'Any general instructions for your order...',
      paymentMethod: 'Payment Method',
      cash: 'Cash',
      cashDesc: 'Pay with cash at your table or counter',
      cardAtCounter: 'Card at Counter',
      cardAtCounterDesc: 'Pay via POS card terminal at the branch',
      onlinePayment: 'Online Payment',
      onlinePaymentDesc: 'Ready to connect to your backend payment provider',
      onlinePaymentNotice:
        'Note: Online payment is prepared for backend PSP integration. No real payment is charged in mock mode.',
      couponTitle: 'Promo / Coupon Code',
      couponPlaceholder: 'Try WELCOME15',
      applyCoupon: 'Apply',
      removeCoupon: 'Remove Coupon',
      couponApplied: 'Coupon applied successfully',
      loyaltyRewardTitle: 'Redeem Loyalty Reward',
      selectRewardPlaceholder: 'Choose an eligible reward for this order',
      noEligibleRewards: 'No eligible rewards yet — earn points on orders',
      applyReward: 'Apply Reward',
      removeReward: 'Remove Reward',
      orderSummary: 'Order Summary',
      placeOrder: 'Place Order',
      placingOrder: 'Submitting & verifying with server...',
      validationNameRequired: 'Name must be at least 2 characters',
      validationPhoneInvalid: 'Please enter a valid phone number',
      validationEmailInvalid: 'Invalid email address format',
      validationAddressRequired: 'Delivery address is required for delivery orders',
      submissionFailedTitle: 'Order Submission Failed',
      submissionFailedDesc:
        'Connection failed before confirmation. No duplicate order was created — you can safely retry.',
      retryOrder: 'Retry Placing Order',
      mockOrderNotice: 'Mock mode: order is simulated locally and not sent to a live kitchen.',
    },
    order: {
      confirmationTitle: 'Order Placed Successfully!',
      confirmationSubtitle: 'Follow live kitchen progress right here in real time.',
      orderNumber: 'Order Number',
      liveTrackingBadge: 'Live Tracking',
      realtimeConnected: 'Connected to live status stream',
      estimatedTime: 'Estimated Time',
      tableNumber: 'Table Number',
      paymentStatus: 'Payment Status',
      orderTime: 'Order Time',
      orderItems: 'Order Items',
      statusPending: 'Pending',
      statusConfirmed: 'Confirmed',
      statusPreparing: 'Preparing',
      statusReady: 'Ready',
      statusServed: 'Served',
      statusCompleted: 'Completed',
      statusRejected: 'Rejected',
      statusCancelled: 'Cancelled',
      paymentPending: 'Pending',
      paymentPaid: 'Paid',
      paymentFailed: 'Failed',
      paymentRefunded: 'Refunded',
      paymentAtCounter: 'Pay at Counter',
      rejectedBannerTitle: 'Order Rejected by Restaurant',
      cancelledBannerTitle: 'Order Cancelled',
      contactRestaurant: 'Contact Restaurant',
      requestAssistance: 'Request Assistance',
      requestBill: 'Request Bill',
      reorder: 'Reorder',
      rateOrder: 'Rate Experience',
      reviewedAlready: 'Thanks for your review!',
      notFoundTitle: 'Order Not Found',
      notFoundDesc: 'We could not find details for this order ID.',
      simulateAdvanceHint: 'Simulate backend status update (Preview)',
    },
    account: {
      loginTitle: 'Sign In with Phone',
      loginSubtitle: 'Sign in to track orders, collect loyalty points, and manage favorites.',
      signUpTitle: 'Create Customer Account',
      otpTitle: 'OTP Verification',
      otpSubtitle: 'Enter the verification code sent to your mobile number',
      phoneLabel: 'Mobile Number',
      nameLabel: 'Full Name',
      emailLabel: 'Email (Optional)',
      sendOtp: 'Send Verification Code',
      verifyOtp: 'Verify & Sign In',
      resendOtp: 'Resend Code',
      demoOtpHint: 'Demo OTP code for testing: 1234',
      continueAsGuest: 'Continue as Guest',
      switchToSignUp: "Don't have an account? Sign Up",
      switchToLogin: 'Already have an account? Sign In',
      logout: 'Log Out',
      profileTitle: 'Account & Profile',
      editProfile: 'Update Profile',
      profileUpdated: 'Your profile has been updated',
      preferredLanguage: 'Preferred Language',
      orderHistory: 'Order History',
      noOrdersTitle: 'No Past Orders Yet',
      noOrdersDesc: 'Your active and completed orders will appear here for easy reordering.',
      favoritesTitle: 'Saved Favorites',
      noFavoritesTitle: 'No Favorites Yet',
      noFavoritesDesc: 'Tap the heart icon on any item to save it for later.',
      reorderSuccess: 'Previous order items added to your cart',
      reorderPartialWarning: 'Available items were added; some items are no longer available.',
      reorderUnavailableError: 'All items from this order are currently unavailable.',
      viewDetails: 'View Details',
      addToFavorites: 'Save to Favorites',
      removeFromFavorites: 'Remove from Favorites',
      authRequiredTitle: 'Sign in to access your account',
      authRequiredDesc: 'Track loyalty rewards, view order history, and reorder in one tap.',
      notificationsTitle: 'Notifications',
      markAllRead: 'Mark all read',
      noNotifications: 'No new notifications right now',
    },
    loyalty: {
      title: 'Loyalty Program & Rewards',
      subtitle: 'Earn points and visit milestones on every eligible order.',
      independentNote: 'Points and rewards are specific to this restaurant only.',
      pointsBalance: 'Points Balance',
      currentPoints: 'Current Points',
      totalEarned: 'Total Earned',
      redeemedPoints: 'Redeemed',
      conversionRate: 'Earn Rate',
      visitsTitle: 'Visit Stamp Card',
      visitsProgress: 'Eligible Visits Progress',
      remainingVisits: 'visits left for your reward',
      visitRewardLabel: 'Milestone Reward',
      visitOrderLabel: 'Order',
      tierTitle: 'Membership Tier',
      currentTier: 'Current Tier',
      nextTier: 'Next Tier',
      pointsToNextTier: 'points to next tier',
      tierPerks: 'Tier Benefits',
      maxTierReached: 'You have reached the highest tier!',
      rewardsTitle: 'Available Rewards',
      rewardsSubtitle: 'Redeem your points or milestones for server-verified rewards.',
      redeemNow: 'Redeem Reward',
      redeemed: 'Redeemed',
      locked: 'Locked',
      expired: 'Expired',
      useInCheckout: 'Use at Checkout',
      pointsRequired: 'pts required',
      expiresOn: 'Expires',
      termsLabel: 'Terms:',
      historyTitle: 'Loyalty Activity History',
      noHistory: 'No loyalty transactions recorded yet.',
      txEarned: 'Points Earned',
      txRedeemed: 'Points Redeemed',
      txClaimed: 'Reward Claimed',
      txExpired: 'Points Expired',
      txAdjustment: 'Adjustment',
      redeemSuccessTitle: 'Reward redeemed and confirmed by server',
      redeemFailedTitle: 'Reward redemption failed',
    },
    services: {
      title: 'Table Services & Assistance',
      subtitle: 'Connect directly with the restaurant service team',
      callWaiter: 'Call Waiter',
      callWaiterDesc: 'Ask a server to come to your table',
      requestBill: 'Request Bill',
      requestBillDesc: 'Have your check prepared and brought to your table',
      requestAssistance: 'Request Assistance',
      requestAssistanceDesc: 'Request napkins, cutlery, or quick help',
      optionalNote: 'Quick Note (Optional)',
      notePlaceholder: 'e.g. Need extra water or kids menu...',
      sendRequest: 'Send Request',
      requestSent: 'Your request has been sent to the staff.',
      cooldownActive: 'A similar request was sent recently. Please wait',
      tableInfoTitle: 'Session & Table Information',
      ratingTitle: 'Rate Your Order & Service',
      ratingSubtitle: 'Your feedback helps the restaurant improve',
      overallRating: 'Overall Experience',
      foodRating: 'Food Quality',
      serviceRating: 'Service',
      reviewComment: 'Comments (Optional)',
      reviewPlaceholder: 'Tell us about taste, presentation, and speed...',
      submitReview: 'Submit Review',
      reviewSuccess: 'Thank you! Your review has been submitted.',
    },
    offers: {
      title: 'Offers & Promotions',
      subtitle: 'Active restaurant deals — expired offers are automatically hidden',
      emptyTitle: 'No Active Offers Right Now',
      emptyDesc: 'Check back soon or browse loyalty rewards for savings.',
      expiresAt: 'Valid until',
      terms: 'Terms:',
      applyCode: 'Use Code',
      orderItem: 'Order Deal',
      typePercentage: '% Off',
      typeFixed: 'Fixed Off',
      typeBogo: 'Buy 1 Get 1',
      typeCombo: 'Combo Deal',
      typeLimited: 'Limited Time',
      typeFeatured: 'Featured',
    },
  },
};
