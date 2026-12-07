// ================================
// PANORA - SMART SHOPPING
// ================================

// 1. PRODUCTS

const products = [
  {
    id: 1,
    name: "Fresh Apples",
    category: "Fruits",
    price: 12,
    oldPrice: 16,
    emoji: "🍎",
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500"
  },
  {
    id: 2,
    name: "Fresh Bananas",
    category: "Fruits",
    price: 8,
    oldPrice: 10,
    emoji: "🍌",
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=500"
  },
  {
    id: 3,
    name: "Fresh Strawberries",
    category: "Fruits",
    price: 18,
    oldPrice: 22,
    emoji: "🍓",
    image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=500"
  },
  {
    id: 4,
    name: "Fresh Tomatoes",
    category: "Vegetables",
    price: 7,
    oldPrice: 9,
    emoji: "🍅",
    image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=500"
  },
  {
    id: 5,
    name: "Broccoli",
    category: "Vegetables",
    price: 11,
    oldPrice: 14,
    emoji: "🥦",
    image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=500"
  },
  {
    id: 6,
    name: "Fresh Carrots",
    category: "Vegetables",
    price: 6,
    oldPrice: 8,
    emoji: "🥕",
    image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=500"
  },
  {
    id: 7,
    name: "Fresh Milk",
    category: "Dairy",
    price: 9,
    oldPrice: 11,
    emoji: "🥛",
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500"
  },
  {
    id: 8,
    name: "Cheese",
    category: "Dairy",
    price: 20,
    oldPrice: 24,
    emoji: "🧀",
    image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=500"
  },
  {
    id: 9,
    name: "Orange Juice",
    category: "Drinks",
    price: 14,
    oldPrice: 17,
    emoji: "🧃",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500"
  },
  {
    id: 10,
    name: "Mineral Water",
    category: "Drinks",
    price: 5,
    oldPrice: 6,
    emoji: "💧",
    image: "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=500"
  },
  {
    id: 11,
    name: "Fresh Croissant",
    category: "Bakery",
    price: 4,
    oldPrice: 5,
    emoji: "🥐",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500"
  },
  {
    id: 12,
    name: "Fresh Bread",
    category: "Bakery",
    price: 3,
    oldPrice: 4,
    emoji: "🍞",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500"
  },
  {
    id: 13,
    name: "Chicken Couscous",
    category: "Meals",
    price: 45,
    oldPrice: 55,
    emoji: "🍲",
    image: "https://tse4.mm.bing.net/th/id/OIP.H03sxV0Khcw6-YKW2SAxsgHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
  },
  {
    id: 14,
    name: "Beef Tagine",
    category: "Meals",
    price: 52,
    oldPrice: 60,
    emoji: "🥘",
    image: "https://tse4.mm.bing.net/th/id/OIP.2YmC60cnGU57hhTT8nLw1AHaFm?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
  },
  {
    id: 15,
    name: "Grilled Chicken Meal",
    category: "Meals",
    price: 48,
    oldPrice: 56,
    emoji: "🍗",
    image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=500"
  },
  {
    id: 16,
    name: "Pasta Alfredo",
    category: "Meals",
    price: 38,
    oldPrice: 45,
    emoji: "🍝",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500"
  },
  {
    id: 17,
    name: "Cheeseburger",
    category: "Fast Food",
    price: 32,
    oldPrice: 38,
    emoji: "🍔",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
  },
  {
    id: 18,
    name: "Margherita Pizza",
    category: "Fast Food",
    price: 40,
    oldPrice: 48,
    emoji: "🍕",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"
  },
  {
    id: 19,
    name: "Chicken Tacos",
    category: "Fast Food",
    price: 28,
    oldPrice: 34,
    emoji: "🌮",
    image: "https://www.eatingonadime.com/wp-content/uploads/2018/10/easy-chicken-ranch-tacos.jpg"
  },
  {
    id: 20,
    name: "French Fries",
    category: "Fast Food",
    price: 15,
    oldPrice: 18,
    emoji: "🍟",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500"
  },
  {
    id: 21,
    name: "Avocado",
    category: "Fruits",
    price: 14,
    oldPrice: 17,
    emoji: "🥑",
    image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=500"
  },
  {
    id: 22,
    name: "Red Bell Pepper",
    category: "Vegetables",
    price: 9,
    oldPrice: 11,
    emoji: "🫑",
    image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=500"
  },
  {
    id: 23,
    name: "Natural Yogurt",
    category: "Dairy",
    price: 6,
    oldPrice: 8,
    emoji: "🥣",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500"
  },
  {
    id: 24,
    name: "Mint Tea",
    category: "Drinks",
    price: 12,
    oldPrice: 15,
    emoji: "🍵",
    image: "https://www.publicdomainpictures.net/pictures/600000/velka/fresh-peppermint-tea.jpg"
  },
  {
    id: 25,
    name: "Chocolate Muffin",
    category: "Bakery",
    price: 8,
    oldPrice: 10,
    emoji: "🧁",
    image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=500"
  },
  {
    id: 26,
    name: "Chicken Shawarma",
    category: "Meals",
    price: 35,
    oldPrice: 42,
    emoji: "🌯",
    image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=500"
  },
  {
    id: 27,
    name: "Fish and Chips",
    category: "Meals",
    price: 42,
    oldPrice: 50,
    emoji: "🐟",
    image: "https://images.unsplash.com/photo-1579208030886-b937da0925dc?w=500"
  },
  {
    id: 28,
    name: "Chicken Nuggets",
    category: "Fast Food",
    price: 24,
    oldPrice: 29,
    emoji: "🍗",
    image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=500"
  },
  {
    id: 29,
    name: "Hot Dog",
    category: "Fast Food",
    price: 22,
    oldPrice: 27,
    emoji: "🌭",
    image: "https://images.unsplash.com/photo-1612392062631-94dd858cba88?w=500"
  }
];

// 2. LANGUAGE

const translations = {
  en: {
    pageTitle: "PANORA - Smart Shopping",
    languageLabel: "Language",
    announcement: "🌿 Smart shopping, better living — Welcome to PANORA!",
    navHome: "Home",
    navCategories: "Categories",
    navShop: "Shop",
    navOffers: "Offers",
    navBudget: "Smart Budget",
    navDashboard: "Dashboard",
    heroBadge: "YOUR SMART MARKET",
    heroTitleFirst: "Shop smarter.",
    heroTitleSecond: "Live better.",
    heroDescription: "Everything you need in one place. Discover fresh products, amazing offers and shop without exceeding your budget.",
    heroImageAlt: "Colorful fresh salad with vegetables",
    startShopping: "Start Shopping →",
    myBudget: "My Budget",
    metricProducts: "Products",
    metricSmart: "Smart",
    metricBudgetSystem: "Budget system",
    metricEasy: "Easy",
    metricShopping: "Shopping",
    categoriesEyebrow: "EXPLORE",
    categoriesTitle: "Shop by category",
    categoryAll: "All",
    categoryFruits: "Fruits",
    categoryVegetables: "Vegetables",
    categoryDairy: "Dairy",
    categoryDrinks: "Drinks",
    categoryBakery: "Bakery",
    categoryMeals: "Meals",
    categoryFastFood: "Fast Food",
    budgetBadge: "PANORA EXCLUSIVE",
    budgetHeadlineFirst: "Your money.",
    budgetHeadlineSecond: "Your rules.",
    budgetDescription: "Set your shopping budget and keep track of every dirham.",
    budgetInputLabel: "Enter your budget (DH)",
    budgetInputPlaceholder: "Example: 500",
    setBudget: "Set",
    yourBudget: "Your budget",
    remaining: "Remaining",
    budgetMessageInitial: "Set your budget to get started.",
    dashboardEyebrow: "MY OVERVIEW",
    dashboardTitle: "My shopping dashboard",
    dashboardDescription: "A live summary of this shopping session. This demo does not save account data.",
    dashboardShopButton: "Browse products →",
    dashboardBasketLabel: "Products in basket",
    dashboardFavoritesLabel: "Saved favorites",
    dashboardRemainingLabel: "Budget remaining",
    dashboardBudgetUnset: "Not set",
    dashboardTotalLabel: "Amount due",
    dashboardBudgetProgress: "Budget progress",
    offersEyebrow: "SPECIAL DEALS",
    offersTitle: "Save on our special offers!",
    offersDescription: "Look for the discount badge on products.",
    offersButton: "Explore offers →",
    shopEyebrow: "OUR COLLECTION",
    shopTitle: "Discover our products",
    shopDescription: "Find everything you need.",
    searchPlaceholder: "Search products...",
    sortDefault: "Sort by",
    sortLow: "Price: Low to High",
    sortHigh: "Price: High to Low",
    noProducts: "No products found.",
    whyTitle: "Why choose PANORA?",
    featureBudgetTitle: "Budget Control",
    featureBudgetDescription: "Keep your expenses under control.",
    featureShoppingTitle: "Easy Shopping",
    featureShoppingDescription: "Find everything in one place.",
    featureFavoritesTitle: "Your Favorites",
    featureFavoritesDescription: "Save the products you love.",
    featureChoicesTitle: "Smart Choices",
    featureChoicesDescription: "Shop better, waste less.",
    basketTitle: "My Basket",
    basketEmpty: "Your basket is empty 🛒",
    deliveryAddress: "Delivery address",
    deliveryPlaceholder: "Enter your full delivery address",
    fixedDeliveryFee: "Fixed delivery fee: 20 DH",
    promoCodeLabel: "Promo code",
    promoCodePlaceholder: "Enter promo code",
    applyPromo: "Apply",
    promoDiscount: "Promo discount",
    promoSuccess: "PANORA10 applied: up to 10 DH off your subtotal.",
    promoInvalid: "That promo code is invalid.",
    promoEmpty: "Enter a promo code first.",
    promoNeedsItems: "Add products to your basket before applying a code.",
    subtotal: "Subtotal",
    delivery: "Delivery",
    total: "Total",
    continue: "Continue →",
    favoritesTitle: "My Favorites",
    favoritesAriaLabel: "Favorites",
    addToBasket: "Add to Basket",
    toastDefault: "Added successfully!",
    footerDescription: "Your smart shopping destination. Shop with confidence and control.",
    footerExplore: "Explore",
    footerCustomerCare: "Customer Care",
    contactUs: "Contact us",
    faq: "FAQ",
    deliveryInformation: "Delivery information",
    footerStayConnected: "Stay connected",
    copyright: "© 2026 PANORA. All rights reserved.",
    currency: "DH",
    toastProductAdded: "Product added to your basket!",
    toastProductRemoved: "Product removed!",
    toastInvalidBudget: "Please enter a valid budget!",
    toastBudgetUpdated: "Your budget has been updated!",
    toastFavoriteRemoved: "Removed from favorites!",
    toastFavoriteAdded: "Added to favorites!",
    toastEmptyBasket: "Your basket is empty!",
    toastMissingAddress: "Please enter your delivery address!",
    toastOverBudget: "Your basket is over budget!",
    budgetExceeded: "⚠️ You exceeded your budget by {amount}!",
    budgetUsedAll: "You have used your entire budget!",
    budgetStillAvailable: "Great! You still have {amount} available.",
    budgetWarning: "Your basket exceeds your budget!",
    favoritesEmpty: "You don't have any favorites yet ♡",
    favoritesAdd: "Add",
    remove: "Remove",
    checkoutThanks: "Thank you for shopping with PANORA!",
    checkoutAddress: "Delivery address:",
    checkoutSubtotal: "Subtotal:",
    checkoutDelivery: "Delivery fee:",
    checkoutTotal: "Total:",
    checkoutDemo: "This is a demo. Online payment is not connected yet."
  },
  ar: {
    pageTitle: "بانورا - تسوّق ذكي",
    languageLabel: "اللغة",
    announcement: "🌿 تسوّق بذكاء، وعِش أفضل — مرحبًا بك في بانورا!",
    navHome: "الرئيسية",
    navCategories: "الأقسام",
    navShop: "المتجر",
    navOffers: "العروض",
    navBudget: "الميزانية الذكية",
    navDashboard: "لوحة التحكم",
    heroBadge: "سوقك الذكي",
    heroTitleFirst: "تسوّق بذكاء.",
    heroTitleSecond: "عِش أفضل.",
    heroDescription: "كل ما تحتاجه في مكان واحد. اكتشف المنتجات الطازجة والعروض الرائعة وتسوق دون تجاوز ميزانيتك.",
    heroImageAlt: "سلطة طازجة وملونة بالخضروات",
    startShopping: "ابدأ التسوق ←",
    myBudget: "ميزانيتي",
    metricProducts: "منتجات",
    metricSmart: "ذكي",
    metricBudgetSystem: "نظام الميزانية",
    metricEasy: "سهل",
    metricShopping: "التسوق",
    categoriesEyebrow: "اكتشف",
    categoriesTitle: "تسوّق حسب الفئة",
    categoryAll: "الكل",
    categoryFruits: "فواكه",
    categoryVegetables: "خضروات",
    categoryDairy: "ألبان",
    categoryDrinks: "مشروبات",
    categoryBakery: "مخبوزات",
    categoryMeals: "وجبات",
    categoryFastFood: "وجبات سريعة",
    budgetBadge: "حصري من بانورا",
    budgetHeadlineFirst: "أموالك.",
    budgetHeadlineSecond: "وقواعدك.",
    budgetDescription: "حدّد ميزانية التسوق وتابع كل درهم.",
    budgetInputLabel: "أدخل ميزانيتك (د.م.)",
    budgetInputPlaceholder: "مثال: 500",
    setBudget: "تحديد",
    yourBudget: "ميزانيتك",
    remaining: "المتبقي",
    budgetMessageInitial: "حدّد ميزانيتك للبدء.",
    dashboardEyebrow: "نظرتي العامة",
    dashboardTitle: "لوحة التسوق الخاصة بي",
    dashboardDescription: "ملخص مباشر لجلسة التسوق الحالية. هذا العرض التجريبي لا يحفظ بيانات الحساب.",
    dashboardShopButton: "تصفّح المنتجات ←",
    dashboardBasketLabel: "المنتجات في السلة",
    dashboardFavoritesLabel: "المفضلة المحفوظة",
    dashboardRemainingLabel: "المتبقي من الميزانية",
    dashboardBudgetUnset: "غير محددة",
    dashboardTotalLabel: "المبلغ المستحق",
    dashboardBudgetProgress: "تقدم الميزانية",
    offersEyebrow: "عروض خاصة",
    offersTitle: "وفّر مع عروضنا الخاصة!",
    offersDescription: "ابحث عن شارة التخفيض على المنتجات.",
    offersButton: "اكتشف العروض ←",
    shopEyebrow: "مجموعتنا",
    shopTitle: "اكتشف منتجاتنا",
    shopDescription: "اعثر على كل ما تحتاجه.",
    searchPlaceholder: "ابحث عن المنتجات...",
    sortDefault: "ترتيب حسب",
    sortLow: "السعر: من الأقل إلى الأعلى",
    sortHigh: "السعر: من الأعلى إلى الأقل",
    noProducts: "لم يتم العثور على منتجات.",
    whyTitle: "لماذا تختار بانورا؟",
    featureBudgetTitle: "التحكم في الميزانية",
    featureBudgetDescription: "حافظ على نفقاتك تحت السيطرة.",
    featureShoppingTitle: "تسوّق بسهولة",
    featureShoppingDescription: "اعثر على كل شيء في مكان واحد.",
    featureFavoritesTitle: "مفضلاتك",
    featureFavoritesDescription: "احفظ المنتجات التي تحبها.",
    featureChoicesTitle: "خيارات ذكية",
    featureChoicesDescription: "تسوّق بشكل أفضل وقلّل الهدر.",
    basketTitle: "سلتي",
    basketEmpty: "سلتك فارغة 🛒",
    deliveryAddress: "عنوان التوصيل",
    deliveryPlaceholder: "أدخل عنوان التوصيل الكامل",
    fixedDeliveryFee: "رسوم التوصيل الثابتة: 20 د.م.",
    promoCodeLabel: "رمز الخصم",
    promoCodePlaceholder: "أدخل رمز الخصم",
    applyPromo: "تطبيق",
    promoDiscount: "خصم الرمز",
    promoSuccess: "تم تفعيل PANORA10: خصم يصل إلى 10 د.م. من المجموع الفرعي.",
    promoInvalid: "رمز الخصم غير صالح.",
    promoEmpty: "أدخل رمز الخصم أولاً.",
    promoNeedsItems: "أضف منتجات إلى سلتك قبل تطبيق الرمز.",
    subtotal: "المجموع الفرعي",
    delivery: "التوصيل",
    total: "الإجمالي",
    continue: "متابعة ←",
    favoritesTitle: "مفضلاتي",
    favoritesAriaLabel: "المفضلة",
    addToBasket: "أضف إلى السلة",
    toastDefault: "تمت الإضافة بنجاح!",
    footerDescription: "وجهتك للتسوق الذكي. تسوّق بثقة وتحكّم.",
    footerExplore: "استكشف",
    footerCustomerCare: "خدمة العملاء",
    contactUs: "اتصل بنا",
    faq: "الأسئلة الشائعة",
    deliveryInformation: "معلومات التوصيل",
    footerStayConnected: "تابعنا",
    copyright: "© 2026 بانورا. جميع الحقوق محفوظة.",
    currency: "د.م.",
    toastProductAdded: "تمت إضافة المنتج إلى سلتك!",
    toastProductRemoved: "تمت إزالة المنتج!",
    toastInvalidBudget: "يرجى إدخال ميزانية صحيحة!",
    toastBudgetUpdated: "تم تحديث ميزانيتك!",
    toastFavoriteRemoved: "تمت الإزالة من المفضلة!",
    toastFavoriteAdded: "تمت الإضافة إلى المفضلة!",
    toastEmptyBasket: "سلتك فارغة!",
    toastMissingAddress: "يرجى إدخال عنوان التوصيل!",
    toastOverBudget: "تتجاوز سلتك ميزانيتك!",
    budgetExceeded: "⚠️ تجاوزت ميزانيتك بمقدار {amount}!",
    budgetUsedAll: "لقد استخدمت ميزانيتك بالكامل!",
    budgetStillAvailable: "رائع! لا يزال لديك {amount}.",
    budgetWarning: "تتجاوز سلتك ميزانيتك!",
    favoritesEmpty: "ليس لديك منتجات في المفضلة بعد ♡",
    favoritesAdd: "أضف",
    remove: "إزالة",
    checkoutThanks: "شكرًا لتسوّقك من بانورا!",
    checkoutAddress: "عنوان التوصيل:",
    checkoutSubtotal: "المجموع الفرعي:",
    checkoutDelivery: "رسوم التوصيل:",
    checkoutTotal: "الإجمالي:",
    checkoutDemo: "هذا عرض تجريبي. الدفع عبر الإنترنت غير متاح حاليًا."
  },
  fr: {
    pageTitle: "PANORA - Courses intelligentes",
    languageLabel: "Langue",
    announcement: "🌿 Achetez malin, vivez mieux — bienvenue chez PANORA !",
    navHome: "Accueil",
    navCategories: "Catégories",
    navShop: "Boutique",
    navOffers: "Promotions",
    navBudget: "Budget malin",
    navDashboard: "Tableau de bord",
    heroBadge: "VOTRE MARCHÉ INTELLIGENT",
    heroTitleFirst: "Achetez malin.",
    heroTitleSecond: "Vivez mieux.",
    heroDescription: "Tout ce qu'il vous faut au même endroit. Découvrez des produits frais et de belles offres, tout en respectant votre budget.",
    heroImageAlt: "Salade fraîche et colorée aux légumes",
    startShopping: "Commencer mes achats →",
    myBudget: "Mon budget",
    metricProducts: "Produits",
    metricSmart: "Malin",
    metricBudgetSystem: "Gestion du budget",
    metricEasy: "Simple",
    metricShopping: "Achats",
    categoriesEyebrow: "DÉCOUVRIR",
    categoriesTitle: "Acheter par catégorie",
    categoryAll: "Tout",
    categoryFruits: "Fruits",
    categoryVegetables: "Légumes",
    categoryDairy: "Produits laitiers",
    categoryDrinks: "Boissons",
    categoryBakery: "Boulangerie",
    categoryMeals: "Plats",
    categoryFastFood: "Fast-food",
    budgetBadge: "EXCLUSIVITÉ PANORA",
    budgetHeadlineFirst: "Votre argent.",
    budgetHeadlineSecond: "Vos règles.",
    budgetDescription: "Définissez votre budget et suivez chaque dirham dépensé.",
    budgetInputLabel: "Saisissez votre budget (DH)",
    budgetInputPlaceholder: "Exemple : 500",
    setBudget: "Définir",
    yourBudget: "Votre budget",
    remaining: "Restant",
    budgetMessageInitial: "Définissez votre budget pour commencer.",
    dashboardEyebrow: "MON APERÇU",
    dashboardTitle: "Mon tableau de bord shopping",
    dashboardDescription: "Résumé en direct de cette session d'achat. Cette démo n'enregistre pas les données du compte.",
    dashboardShopButton: "Voir les produits →",
    dashboardBasketLabel: "Articles dans le panier",
    dashboardFavoritesLabel: "Favoris enregistrés",
    dashboardRemainingLabel: "Budget restant",
    dashboardBudgetUnset: "Non défini",
    dashboardTotalLabel: "Montant à payer",
    dashboardBudgetProgress: "Suivi du budget",
    offersEyebrow: "OFFRES SPÉCIALES",
    offersTitle: "Profitez de nos offres spéciales !",
    offersDescription: "Repérez le badge de réduction sur les produits.",
    offersButton: "Voir les offres →",
    shopEyebrow: "NOTRE SÉLECTION",
    shopTitle: "Découvrez nos produits",
    shopDescription: "Trouvez tout ce qu'il vous faut.",
    searchPlaceholder: "Rechercher des produits...",
    sortDefault: "Trier par",
    sortLow: "Prix : du moins cher au plus cher",
    sortHigh: "Prix : du plus cher au moins cher",
    noProducts: "Aucun produit trouvé.",
    whyTitle: "Pourquoi choisir PANORA ?",
    featureBudgetTitle: "Maîtrise du budget",
    featureBudgetDescription: "Gardez vos dépenses sous contrôle.",
    featureShoppingTitle: "Achats faciles",
    featureShoppingDescription: "Trouvez tout au même endroit.",
    featureFavoritesTitle: "Vos favoris",
    featureFavoritesDescription: "Enregistrez les produits que vous aimez.",
    featureChoicesTitle: "Choix malins",
    featureChoicesDescription: "Achetez mieux et réduisez le gaspillage.",
    basketTitle: "Mon panier",
    basketEmpty: "Votre panier est vide 🛒",
    deliveryAddress: "Adresse de livraison",
    deliveryPlaceholder: "Saisissez votre adresse complète",
    fixedDeliveryFee: "Frais de livraison fixes : 20 DH",
    promoCodeLabel: "Code promo",
    promoCodePlaceholder: "Saisissez le code promo",
    applyPromo: "Appliquer",
    promoDiscount: "Réduction promo",
    promoSuccess: "PANORA10 appliqué : jusqu'à 10 DH de réduction sur le sous-total.",
    promoInvalid: "Ce code promo est invalide.",
    promoEmpty: "Saisissez d'abord un code promo.",
    promoNeedsItems: "Ajoutez des produits au panier avant d'appliquer un code.",
    subtotal: "Sous-total",
    delivery: "Livraison",
    total: "Total",
    continue: "Continuer →",
    favoritesTitle: "Mes favoris",
    favoritesAriaLabel: "Favoris",
    addToBasket: "Ajouter au panier",
    toastDefault: "Ajouté avec succès !",
    footerDescription: "Votre destination shopping malin. Faites vos achats en toute confiance.",
    footerExplore: "Découvrir",
    footerCustomerCare: "Service client",
    contactUs: "Contactez-nous",
    faq: "FAQ",
    deliveryInformation: "Informations de livraison",
    footerStayConnected: "Suivez-nous",
    copyright: "© 2026 PANORA. Tous droits réservés.",
    currency: "DH",
    toastProductAdded: "Produit ajouté à votre panier !",
    toastProductRemoved: "Produit retiré !",
    toastInvalidBudget: "Veuillez saisir un budget valide !",
    toastBudgetUpdated: "Votre budget a été mis à jour !",
    toastFavoriteRemoved: "Retiré des favoris !",
    toastFavoriteAdded: "Ajouté aux favoris !",
    toastEmptyBasket: "Votre panier est vide !",
    toastMissingAddress: "Veuillez saisir votre adresse de livraison !",
    toastOverBudget: "Votre panier dépasse votre budget !",
    budgetExceeded: "⚠️ Votre budget est dépassé de {amount} !",
    budgetUsedAll: "Vous avez utilisé tout votre budget !",
    budgetStillAvailable: "Il vous reste {amount}.",
    budgetWarning: "Votre panier dépasse votre budget !",
    favoritesEmpty: "Vous n'avez pas encore de favoris ♡",
    favoritesAdd: "Ajouter",
    remove: "Retirer",
    checkoutThanks: "Merci d'avoir choisi PANORA !",
    checkoutAddress: "Adresse de livraison :",
    checkoutSubtotal: "Sous-total :",
    checkoutDelivery: "Frais de livraison :",
    checkoutTotal: "Total :",
    checkoutDemo: "Ceci est une démo. Le paiement en ligne n'est pas encore disponible."
  }
};

const arabicProductNames = {
  1: "تفاح طازج",
  2: "موز طازج",
  3: "فراولة طازجة",
  4: "طماطم طازجة",
  5: "بروكلي",
  6: "جزر طازج",
  7: "حليب طازج",
  8: "جبن",
  9: "عصير برتقال",
  10: "مياه معدنية",
  11: "كرواسون طازج",
  12: "خبز طازج",
  13: "كسكس بالدجاج",
  14: "طاجين لحم البقر",
  15: "وجبة دجاج مشوي",
  16: "باستا ألفريدو",
  17: "برغر بالجبن",
  18: "بيتزا مارغريتا",
  19: "تاكو بالدجاج",
  20: "بطاطس مقلية",
  21: "أفوكادو",
  22: "فلفل أحمر حلو",
  23: "زبادي طبيعي",
  24: "شاي بالنعناع",
  25: "مافن بالشوكولاتة",
  26: "شاورما دجاج",
  27: "سمك وبطاطس",
  28: "ناجتس الدجاج",
  29: "هوت دوغ"
};

const frenchProductNames = {
  1: "Pommes fraîches",
  2: "Bananes fraîches",
  3: "Fraises fraîches",
  4: "Tomates fraîches",
  5: "Brocoli",
  6: "Carottes fraîches",
  7: "Lait frais",
  8: "Fromage",
  9: "Jus d'orange",
  10: "Eau minérale",
  11: "Croissant frais",
  12: "Pain frais",
  13: "Couscous au poulet",
  14: "Tajine de bœuf",
  15: "Poulet grillé",
  16: "Pâtes Alfredo",
  17: "Cheeseburger",
  18: "Pizza Margherita",
  19: "Tacos au poulet",
  20: "Frites",
  21: "Avocat",
  22: "Poivron rouge",
  23: "Yaourt nature",
  24: "Thé à la menthe",
  25: "Muffin au chocolat",
  26: "Shawarma au poulet",
  27: "Poisson et frites",
  28: "Nuggets de poulet",
  29: "Hot-dog"
};

const categoryTranslationKeys = {
  Fruits: "categoryFruits",
  Vegetables: "categoryVegetables",
  Dairy: "categoryDairy",
  Drinks: "categoryDrinks",
  Bakery: "categoryBakery",
  Meals: "categoryMeals",
  "Fast Food": "categoryFastFood"
};

let currentLanguage = "en";

function translate(key, values = {}) {
  const template = translations[currentLanguage][key] || translations.en[key] || key;
  return template.replace(/\{(\w+)\}/g, (match, name) =>
    values[name] === undefined ? match : values[name]
  );
}

function getProductName(product) {
  if (currentLanguage === "ar") {
    return arabicProductNames[product.id] || product.name;
  }

  if (currentLanguage === "fr") {
    return frenchProductNames[product.id] || product.name;
  }

  return product.name;
}

function getCategoryName(category) {
  const key = categoryTranslationKeys[category];
  return key ? translate(key) : category;
}

function formatPrice(amount) {
  return `${amount} ${translate("currency")}`;
}

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";
  document.title = translate("pageTitle");
  document.getElementById("language-select").value = currentLanguage;

  document.querySelectorAll("[data-i18n]").forEach(element => {
    element.textContent = translate(element.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    element.placeholder = translate(element.dataset.i18nPlaceholder);
  });

  document.querySelectorAll("[data-i18n-alt]").forEach(element => {
    element.alt = translate(element.dataset.i18nAlt);
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach(element => {
    element.setAttribute("aria-label", translate(element.dataset.i18nAriaLabel));
  });

  updatePromoMessage();
  searchProducts();
  updateCart();

  if (!document.getElementById("favorites-modal").classList.contains("hidden")) {
    showFavorites();
  }
}


// 3. VARIABLES

const DELIVERY_FEE = 20;
const PROMO_CODE = "PANORA10";
const PROMO_DISCOUNT = 10;
let cart = [];
let favorites = [];
let budget = 0;
let appliedPromoCode = "";
let promoMessageKey = "";
let activeCategory = "All";
let currentProducts = [...products];


// 3. DISPLAY PRODUCTS

function displayProducts(list) {
  const grid = document.getElementById("products-grid");
  const emptyMessage = document.getElementById("empty-message");

  grid.innerHTML = "";

  if (list.length === 0) {
    emptyMessage.classList.remove("hidden");
    return;
  }

  emptyMessage.classList.add("hidden");

  list.forEach(product => {
    const isFavorite = favorites.includes(product.id);
    const discountPercent = product.oldPrice > product.price
      ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
      : 0;

    const card = document.createElement("div");

    card.className =
      "bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 group";

    card.innerHTML = `
      <div class="relative bg-gray-100 h-40 md:h-52 overflow-hidden">

        <img
          src="${product.image}"
          alt="${getProductName(product)}"
          class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          loading="lazy"
          onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">

        <div class="hidden w-full h-full items-center justify-center text-6xl">
          ${product.emoji}
        </div>

        <span class="absolute top-3 left-3 bg-white text-panora-green text-xs font-bold px-3 py-1 rounded-full">
          ${getCategoryName(product.category)}
        </span>

        ${discountPercent > 0 ? `
          <span class="absolute bottom-3 left-3 bg-panora-orange text-white text-xs font-bold px-3 py-1 rounded-full">
            -${discountPercent}%
          </span>
        ` : ""}

        <button
          onclick="toggleFavorite(${product.id})"
          class="absolute top-3 right-3 bg-white w-9 h-9 rounded-full shadow">
          <span class="text-xl ${isFavorite ? "text-red-500" : "text-gray-500"}">
            ${isFavorite ? "♥" : "♡"}
          </span>
        </button>
      </div>

      <div class="p-4">
        <h3 class="font-bold text-sm md:text-base">${getProductName(product)}</h3>

        <div class="flex items-center gap-2 mt-3">
          <span class="text-panora-green font-black text-lg">
            ${formatPrice(product.price)}
          </span>
          <span class="text-gray-400 line-through text-xs">
            ${formatPrice(product.oldPrice)}
          </span>
        </div>

        <button
          onclick="addToCart(${product.id})"
          class="w-full bg-panora-green hover:bg-panora-dark text-white py-2.5 rounded-xl mt-4 font-semibold transition">
          + ${translate("addToBasket")}
        </button>
      </div>
    `;

    grid.appendChild(card);
  });
}


// 4. CATEGORY FILTER

function filterCategory(category) {
  activeCategory = category;

  if (category === "All") {
    currentProducts = [...products];
  } else {
    currentProducts = products.filter(
      product => product.category === category
    );
  }

  document.getElementById("search-input").value = "";
  document.getElementById("sort-select").value = "default";

  displayProducts(currentProducts);

  document.getElementById("shop").scrollIntoView({
    behavior: "smooth"
  });
}


function showPromotions() {
  activeCategory = "Offers";
  currentProducts = products.filter(
    product => product.oldPrice > product.price
  );

  document.getElementById("search-input").value = "";
  document.getElementById("sort-select").value = "default";

  displayProducts(currentProducts);

  document.getElementById("shop").scrollIntoView({
    behavior: "smooth"
  });
}


// 5. SEARCH PRODUCTS

function searchProducts() {
  const search = document
    .getElementById("search-input")
    .value.toLowerCase()
    .trim();

  const filtered = currentProducts.filter(product =>
    product.name.toLowerCase().includes(search) ||
    getProductName(product).toLowerCase().includes(search) ||
    product.category.toLowerCase().includes(search) ||
    getCategoryName(product.category).toLowerCase().includes(search)
  );

  displayProducts(filtered);
}


// 6. SORT PRODUCTS

function sortProducts() {
  const sort = document.getElementById("sort-select").value;

  let sorted = [...currentProducts];

  if (sort === "low") {
    sorted.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    sorted.sort((a, b) => b.price - a.price);
  }

  displayProducts(sorted);
}


// 7. ADD TO CART

function addToCart(id) {
  const product = products.find(item => item.id === id);

  if (!product) return;

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      ...product,
      quantity: 1
    });
  }

  updateCart();
  showToast("toastProductAdded");
}


// 8. CHANGE QUANTITY

function changeQuantity(id, amount) {
  const item = cart.find(product => product.id === id);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== id);
  }

  updateCart();
}


// 9. CALCULATE TOTAL

function getTotal() {
  return getSubtotal() + (cart.length > 0 ? DELIVERY_FEE : 0) - getPromoDiscount();
}

function getSubtotal() {
  return cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
}

function getPromoDiscount() {
  return appliedPromoCode === PROMO_CODE
    ? Math.min(PROMO_DISCOUNT, getSubtotal())
    : 0;
}


function applyPromoCode() {
  const input = document.getElementById("promo-code");
  const code = input.value.trim().toUpperCase();

  if (!code) {
    appliedPromoCode = "";
    promoMessageKey = "promoEmpty";
  } else if (cart.length === 0) {
    appliedPromoCode = "";
    promoMessageKey = "promoNeedsItems";
  } else if (code !== PROMO_CODE) {
    appliedPromoCode = "";
    promoMessageKey = "promoInvalid";
  } else {
    appliedPromoCode = PROMO_CODE;
    input.value = PROMO_CODE;
    promoMessageKey = "promoSuccess";
  }

  updatePromoMessage();
  updateCart();
}


function updatePromoMessage() {
  const message = document.getElementById("promo-message");
  const isSuccess = promoMessageKey === "promoSuccess";

  message.textContent = promoMessageKey ? translate(promoMessageKey) : "";
  message.classList.toggle("text-green-600", isSuccess);
  message.classList.toggle("text-red-500", Boolean(promoMessageKey) && !isSuccess);
}


// 10. UPDATE CART

function updateCart() {
  const container = document.getElementById("cart-items");

  if (cart.length === 0 && appliedPromoCode) {
    appliedPromoCode = "";
    promoMessageKey = "";
    document.getElementById("promo-code").value = "";
  }

  container.innerHTML = "";

  let count = 0;

  cart.forEach(item => {
    count += item.quantity;

    container.innerHTML += `
      <div class="flex items-center gap-3 border-b py-4">

        <div class="bg-gray-100 rounded-xl w-14 h-14 flex items-center justify-center text-3xl">
          ${item.emoji}
        </div>

        <div class="flex-1 min-w-0">
          <h3 class="font-bold text-sm">${getProductName(item)}</h3>
          <p class="text-panora-green font-semibold text-sm">
            ${formatPrice(item.price * item.quantity)}
          </p>

          <div class="flex items-center gap-3 mt-2">
            <button
              onclick="changeQuantity(${item.id}, -1)"
              class="bg-gray-100 px-3 rounded-lg">−</button>

            <span>${item.quantity}</span>

            <button
              onclick="changeQuantity(${item.id}, 1)"
              class="bg-gray-100 px-3 rounded-lg">+</button>
          </div>
        </div>

        <button
          onclick="removeFromCart(${item.id})"
          class="text-red-500 text-sm">${translate("remove")}</button>

      </div>
    `;
  });

  if (cart.length === 0) {
    container.innerHTML = `
      <p class="text-center text-gray-400 mt-10">
        ${translate("basketEmpty")}
      </p>
    `;
  }

  document.getElementById("cart-count").textContent = count;
  document.getElementById("cart-subtotal").textContent = getSubtotal();
  document.getElementById("cart-delivery-fee").textContent =
    cart.length > 0 ? DELIVERY_FEE : 0;
  const promoDiscount = getPromoDiscount();
  document.getElementById("cart-promo-discount").textContent = promoDiscount;
  document.getElementById("promo-discount-row").classList.toggle(
    "hidden",
    promoDiscount === 0
  );
  document.getElementById("cart-total").textContent = getTotal();

  updatePromoMessage();
  updateBudgetDisplay();
}


// 11. REMOVE PRODUCT

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);

  updateCart();
  showToast("toastProductRemoved");
}


// 12. SMART BUDGET

function setBudget() {
  const input = document.getElementById("budget-input");
  const value = Number(input.value);

  if (!Number.isFinite(value) || value <= 0) {
    showToast("toastInvalidBudget");
    return;
  }

  budget = value;

  updateBudgetDisplay();

  showToast("toastBudgetUpdated");
}


function updateBudgetDisplay() {
  const total = getTotal();
  const remaining = budget - total;

  document.getElementById("budget-value").textContent = budget;
  document.getElementById("remaining").textContent =
    Math.max(remaining, 0);

  const progress = budget > 0
    ? Math.min((total / budget) * 100, 100)
    : 0;

  document.getElementById("budget-progress").style.width =
    progress + "%";

  const message = document.getElementById("budget-message");

  if (budget === 0) {
    message.textContent = translate("budgetMessageInitial");
  } else if (remaining < 0) {
    message.textContent = translate("budgetExceeded", {
      amount: formatPrice(Math.abs(remaining))
    });
  } else if (remaining === 0) {
    message.textContent = translate("budgetUsedAll");
  } else {
    message.textContent = translate("budgetStillAvailable", {
      amount: formatPrice(remaining)
    });
  }

  document.getElementById("cart-budget-warning").textContent =
    budget > 0 && remaining < 0
      ? translate("budgetWarning")
      : "";

  updateDashboard();
}


function updateDashboard() {
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const total = getTotal();
  const remaining = budget - total;
  const progress = budget > 0
    ? Math.min((total / budget) * 100, 100)
    : 0;

  document.getElementById("dashboard-item-count").textContent = itemCount;
  document.getElementById("dashboard-favorites-count").textContent = favorites.length;
  document.getElementById("dashboard-budget-remaining").textContent =
    budget > 0 ? formatPrice(remaining) : translate("dashboardBudgetUnset");
  document.getElementById("dashboard-total").textContent = formatPrice(total);
  document.getElementById("dashboard-budget-percent").textContent =
    Math.round(progress) + "%";
  document.getElementById("dashboard-progress").style.width = progress + "%";

  const status = document.getElementById("dashboard-budget-status");

  if (budget === 0) {
    status.textContent = translate("budgetMessageInitial");
  } else if (remaining < 0) {
    status.textContent = translate("budgetExceeded", {
      amount: formatPrice(Math.abs(remaining))
    });
  } else if (remaining === 0) {
    status.textContent = translate("budgetUsedAll");
  } else {
    status.textContent = translate("budgetStillAvailable", {
      amount: formatPrice(remaining)
    });
  }
}


// 13. OPEN AND CLOSE CART

function toggleCart() {
  const panel = document.getElementById("cart-panel");
  const overlay = document.getElementById("cart-overlay");

  const isClosed = panel.classList.contains("translate-x-full");

  panel.classList.toggle("translate-x-full");
  overlay.classList.toggle("hidden");

  document.body.style.overflow = isClosed ? "hidden" : "";
}


// 14. FAVORITES

function toggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter(item => item !== id);
    showToast("toastFavoriteRemoved");
  } else {
    favorites.push(id);
    showToast("toastFavoriteAdded");
  }

  document.getElementById("fav-count").textContent =
    favorites.length;

  updateDashboard();
  searchProducts();
}


function showFavorites() {
  const modal = document.getElementById("favorites-modal");
  const list = document.getElementById("favorites-list");

  modal.classList.remove("hidden");
  modal.classList.add("flex");

  const favoriteProducts = products.filter(product =>
    favorites.includes(product.id)
  );

  if (favoriteProducts.length === 0) {
    list.innerHTML = `
      <p class="text-center text-gray-400 py-8">
        ${translate("favoritesEmpty")}
      </p>
    `;
    return;
  }

  list.innerHTML = favoriteProducts.map(product => `
    <div class="flex justify-between items-center border-b py-4 gap-3">
      <div>
        <h3 class="font-bold">${product.emoji} ${getProductName(product)}</h3>
        <p class="text-panora-green">${formatPrice(product.price)}</p>
      </div>

      <button
        onclick="addToCart(${product.id})"
        class="bg-panora-green text-white px-4 py-2 rounded-xl text-sm">
        ${translate("favoritesAdd")}
      </button>
    </div>
  `).join("");
}


function closeFavorites() {
  const modal = document.getElementById("favorites-modal");

  modal.classList.add("hidden");
  modal.classList.remove("flex");
}


// 15. CHECKOUT

function checkout() {
  if (cart.length === 0) {
    showToast("toastEmptyBasket");
    return;
  }

  const deliveryAddress = document
    .getElementById("delivery-address")
    .value
    .trim();

  if (!deliveryAddress) {
    showToast("toastMissingAddress");
    return;
  }

  if (budget > 0 && getTotal() > budget) {
    showToast("toastOverBudget");
    return;
  }

  const checkoutLines = [
    translate("checkoutThanks"),
    translate("checkoutAddress") + " " + deliveryAddress,
    translate("checkoutSubtotal") + " " + formatPrice(getSubtotal())
  ];

  if (getPromoDiscount() > 0) {
    checkoutLines.push(
      translate("promoDiscount") + ": -" + formatPrice(getPromoDiscount())
    );
  }

  checkoutLines.push(
    translate("checkoutDelivery") + " " + formatPrice(DELIVERY_FEE),
    translate("checkoutTotal") + " " + formatPrice(getTotal()),
    "",
    translate("checkoutDemo")
  );

  alert(checkoutLines.join("\n"));
}


// 16. TOAST NOTIFICATION

let toastTimer;

function showToast(message) {
  const toast = document.getElementById("toast");

  toast.textContent = translate(message);

  toast.classList.remove("opacity-0");
  toast.classList.add("opacity-100");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("opacity-100");
    toast.classList.add("opacity-0");
  }, 2500);
}


// 17. INITIALIZE WEBSITE

displayProducts(products);
updateCart();
// Courier Registration
function registerCourier(event) {
  event.preventDefault();

  const form = document.getElementById("courier-form");
  const message = document.getElementById("courier-form-message");

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const courierName =
    document.getElementById("courier-name").value.trim();

  message.textContent =
    "Thank you, " + courierName +
    "! Your application has been completed successfully.";

  message.classList.remove("hidden");

  form.reset();
}