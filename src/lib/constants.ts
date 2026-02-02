import { PurityOption, Translations } from "./types";

// Gold purity options (karat-based)
// Formula: purity percentage = (karat / 24) * 100
export const GOLD_PURITY_OPTIONS: PurityOption[] = [
  { label: "24K (99.9%)", labelAr: "عيار 24 (99.9%)", value: 99.9 },
  { label: "22K (91.7%)", labelAr: "عيار 22 (91.7%)", value: 91.7 },
  { label: "21K (87.5%)", labelAr: "عيار 21 (87.5%)", value: 87.5 },
  { label: "18K (75%)", labelAr: "عيار 18 (75%)", value: 75 },
  { label: "14K (58.3%)", labelAr: "عيار 14 (58.3%)", value: 58.3 },
  { label: "Custom", labelAr: "مخصص", value: -1 },
];

// Silver purity options (millesimal fineness)
// Value represents the percentage of pure silver
export const SILVER_PURITY_OPTIONS: PurityOption[] = [
  { label: "999 Fine (99.9%)", labelAr: "فضة 999 (99.9%)", value: 99.9 },
  { label: "970 (97%)", labelAr: "فضة 970 (97%)", value: 97 },
  { label: "925 Sterling (92.5%)", labelAr: "فضة استرليني 925 (92.5%)", value: 92.5 },
  { label: "900 Coin (90%)", labelAr: "فضة 900 (90%)", value: 90 },
  { label: "800 (80%)", labelAr: "فضة 800 (80%)", value: 80 },
  { label: "Custom", labelAr: "مخصص", value: -1 },
];

// Cache duration: 1 hour in milliseconds
export const CACHE_DURATION = 60 * 60 * 1000;

// Local storage key for cached prices
export const CACHE_KEY = "gold_silver_prices_cache";

// Translations
export const TRANSLATIONS: Record<"en" | "ar", Translations> = {
  en: {
    title: "Gold & Silver Calculator",
    subtitle: "Calculate precious metal values in Egyptian Pounds",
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
    currentPrices: "Current Prices",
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
  },
  ar: {
    title: "حاسبة الذهب والفضة",
    subtitle: "احسب قيمة المعادن الثمينة بالجنيه المصري",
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
    currentPrices: "الأسعار الحالية",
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
  },
};
