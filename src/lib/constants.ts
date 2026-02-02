import { PurityOption, Translations, MakingChargePreset } from "./types";

// Gold purity options (karat-based)
// Formula: purity percentage = (karat / 24) * 100
// 21K dominates the Egyptian market (87.5% pure)
export const GOLD_PURITY_OPTIONS: PurityOption[] = [
  { label: "24K (99.9%)", labelAr: "عيار 24 (99.9%)", value: 99.9, karat: 24 },
  { label: "22K (91.7%)", labelAr: "عيار 22 (91.7%)", value: 91.7, karat: 22 },
  { label: "21K (87.5%)", labelAr: "عيار 21 (87.5%)", value: 87.5, karat: 21 }, // Most common in Egypt
  { label: "18K (75%)", labelAr: "عيار 18 (75%)", value: 75, karat: 18 },
  { label: "14K (58.3%)", labelAr: "عيار 14 (58.3%)", value: 58.3, karat: 14 },
  { label: "Custom", labelAr: "مخصص", value: -1 },
];

// Silver purity options (millesimal fineness)
// Value represents the percentage of pure silver
export const SILVER_PURITY_OPTIONS: PurityOption[] = [
  { label: "999 Fine (99.9%)", labelAr: "فضة 999 (99.9%)", value: 99.9, fineness: 999 },
  { label: "970 (97%)", labelAr: "فضة 970 (97%)", value: 97, fineness: 970 },
  { label: "925 Sterling (92.5%)", labelAr: "فضة استرليني 925 (92.5%)", value: 92.5, fineness: 925 },
  { label: "900 Coin (90%)", labelAr: "فضة 900 (90%)", value: 90, fineness: 900 },
  { label: "800 (80%)", labelAr: "فضة 800 (80%)", value: 80, fineness: 800 },
  { label: "Custom", labelAr: "مخصص", value: -1 },
];

/**
 * Making charge presets for different product types in Egyptian market
 * Source: Market research - charges vary by product complexity
 */
export const MAKING_CHARGE_PRESETS: MakingChargePreset[] = [
  { label: "Bars/Ingots", labelAr: "سبائك", min: 20, max: 60, default: 40 },
  { label: "Basic Jewelry", labelAr: "مشغولات بسيطة", min: 50, max: 70, default: 60 },
  { label: "Complex Designs", labelAr: "تصاميم معقدة", min: 80, max: 120, default: 100 },
  { label: "Designer Brands", labelAr: "ماركات مصممين", min: 150, max: 250, default: 200 },
  { label: "Custom", labelAr: "مخصص", min: 0, max: 500, default: 0 },
];

/**
 * Egyptian market constants
 */
export const EGYPTIAN_MARKET = {
  // Hallmark/stamp fee (fixed by Egyptian Stamp Authority)
  HALLMARK_FEE_MIN: 8,
  HALLMARK_FEE_MAX: 11,
  HALLMARK_FEE_DEFAULT: 10,

  // VAT rate on making charges (not on metal value)
  VAT_RATE: 0.14, // 14%

  // Gold Pound (جنيه ذهب) = 8 grams of 21K gold
  GOLD_POUND_WEIGHT: 8,
  GOLD_POUND_KARAT: 21,
  GOLD_POUND_MAKING_CHARGE: 275, // ~250-300 EGP total making charges

  // Silver making charges (lower than gold due to lower base price)
  SILVER_MAKING_CHARGE_DEFAULT: 25,
};

// Cache duration: 15 minutes (to stay within API free tier limits)
// 96 requests/day = well within GoldAPI.io's 100/month free tier
export const CACHE_DURATION = 15 * 60 * 1000;

// Local storage keys
export const CACHE_KEY = "gold_silver_prices_cache_v2";
export const SETTINGS_KEY = "gold_calculator_settings";

// Translations
export const TRANSLATIONS: Record<"en" | "ar", Translations> = {
  en: {
    title: "Egyptian Gold & Silver Calculator",
    subtitle: "Calculate precious metal values with Egyptian market prices",
    goldSection: "Gold",
    silverSection: "Silver",
    weight: "Weight",
    purity: "Purity",
    customPurity: "Custom Purity (%)",
    grams: "grams",
    calculate: "Calculate",
    results: "Results",
    goldValue: "Gold Value",
    silverValue: "Silver Value",
    totalValue: "Total Value",
    currentPrices: "Current Egyptian Market Prices",
    goldPrice: "Gold Price",
    silverPrice: "Silver Price",
    perGram: "per gram",
    lastUpdated: "Last Updated",
    loading: "Loading prices...",
    error: "Failed to fetch prices",
    retry: "Retry",
    pureWeight: "Pure Weight",
    exchangeRate: "Exchange Rate",
    egp: "EGP",
    usd: "USD",
    // Egyptian market specific
    makingCharges: "Making Charges (مصنعية)",
    hallmarkFee: "Hallmark Fee (دمغة)",
    vat: "VAT (14%)",
    includeMakingCharges: "Include Making Charges",
    includeHallmarkFee: "Include Hallmark Fee",
    includeVAT: "Include VAT on Making Charges",
    makingChargePerGram: "Making Charge per Gram",
    productType: "Product Type",
    barsIngots: "Bars/Ingots",
    basicJewelry: "Basic Jewelry",
    complexDesigns: "Complex Designs",
    designerBrands: "Designer Brands",
    custom: "Custom",
    goldPound: "Gold Pound (جنيه ذهب)",
    goldPoundEquivalent: "Equivalent to",
    breakdown: "Cost Breakdown",
    baseMetalValue: "Base Metal Value",
    egyptianMarketCosts: "Egyptian Market Costs",
    priceSource: "Price Source",
    karat21: "21K Gold",
    karat18: "18K Gold",
    karat24: "24K Gold",
    sterling925: "925 Sterling",
  },
  ar: {
    title: "حاسبة الذهب والفضة المصرية",
    subtitle: "احسب قيمة المعادن الثمينة بأسعار السوق المصري",
    goldSection: "الذهب",
    silverSection: "الفضة",
    weight: "الوزن",
    purity: "العيار",
    customPurity: "عيار مخصص (%)",
    grams: "جرام",
    calculate: "احسب",
    results: "النتائج",
    goldValue: "قيمة الذهب",
    silverValue: "قيمة الفضة",
    totalValue: "القيمة الإجمالية",
    currentPrices: "أسعار السوق المصري الحالية",
    goldPrice: "سعر الذهب",
    silverPrice: "سعر الفضة",
    perGram: "للجرام",
    lastUpdated: "آخر تحديث",
    loading: "جاري تحميل الأسعار...",
    error: "فشل في جلب الأسعار",
    retry: "إعادة المحاولة",
    pureWeight: "الوزن الصافي",
    exchangeRate: "سعر الصرف",
    egp: "ج.م",
    usd: "دولار",
    // Egyptian market specific
    makingCharges: "المصنعية",
    hallmarkFee: "الدمغة",
    vat: "ضريبة القيمة المضافة (14%)",
    includeMakingCharges: "إضافة المصنعية",
    includeHallmarkFee: "إضافة الدمغة",
    includeVAT: "إضافة الضريبة على المصنعية",
    makingChargePerGram: "المصنعية للجرام",
    productType: "نوع المنتج",
    barsIngots: "سبائك",
    basicJewelry: "مشغولات بسيطة",
    complexDesigns: "تصاميم معقدة",
    designerBrands: "ماركات مصممين",
    custom: "مخصص",
    goldPound: "الجنيه الذهب",
    goldPoundEquivalent: "يعادل",
    breakdown: "تفاصيل التكلفة",
    baseMetalValue: "قيمة المعدن الأساسية",
    egyptianMarketCosts: "تكاليف السوق المصري",
    priceSource: "مصدر السعر",
    karat21: "ذهب عيار 21",
    karat18: "ذهب عيار 18",
    karat24: "ذهب عيار 24",
    sterling925: "فضة استرليني 925",
  },
};
