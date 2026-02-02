import { MetalPrices } from "./types";
import { CACHE_KEY, CACHE_DURATION } from "./constants";

/**
 * Price Service for fetching gold and silver prices for the Egyptian market
 *
 * This service fetches metal prices from multiple APIs optimized for Egyptian market:
 *
 * API Sources (in order of preference):
 * 1. GoldPriceZ - Free, generous limits (30-60 req/hour), built-in karat formulas
 * 2. GoldAPI.io - Native EGP support, karat prices, 100 free requests/month
 * 3. Metals.live - Free, no API key, real-time spot prices
 * 4. Fallback to cached/approximate Egyptian market prices
 *
 * Price Conversion:
 * - APIs return prices in USD per troy ounce
 * - 1 troy ounce = 31.1035 grams
 * - Price per gram (USD) = Price per troy ounce / 31.1035
 * - Price per gram (EGP) = Price per gram (USD) × USD/EGP exchange rate
 *
 * Karat Calculations:
 * - 24K (99.9%): Base price
 * - 21K (87.5%): price_24K × 0.875 (most common in Egyptian market)
 * - 18K (75%): price_24K × 0.75
 */

const TROY_OUNCE_TO_GRAMS = 31.1035;

// Fallback prices based on approximate Egyptian market values (updated periodically)
// These are used when all APIs fail
const FALLBACK_PRICES: MetalPrices = {
  gold: 4200, // Approximate 24K gold price per gram in EGP
  gold21k: 3675, // 21K = 24K × 0.875
  gold18k: 3150, // 18K = 24K × 0.75
  silver: 52, // Approximate 999 silver price per gram in EGP
  silver925: 48, // 925 sterling
  timestamp: Date.now(),
  usdToEgp: 50, // Approximate exchange rate
  source: "fallback",
};

/**
 * Get cached prices from localStorage
 */
function getCachedPrices(): MetalPrices | null {
  if (typeof window === "undefined") return null;

  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (!cached) return null;

    const prices: MetalPrices = JSON.parse(cached);

    // Check if cache is still valid (15 minutes)
    if (Date.now() - prices.timestamp < CACHE_DURATION) {
      return prices;
    }

    return null;
  } catch {
    return null;
  }
}

/**
 * Get expired cache (for fallback when APIs fail)
 */
function getExpiredCache(): MetalPrices | null {
  if (typeof window === "undefined") return null;

  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (!cached) return null;
    return JSON.parse(cached);
  } catch {
    return null;
  }
}

/**
 * Save prices to localStorage cache
 */
function cachePrices(prices: MetalPrices): void {
  if (typeof window === "undefined") return;

  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(prices));
  } catch {
    console.warn("Failed to cache prices");
  }
}

/**
 * Fetch exchange rate from free APIs
 * Tries multiple sources for reliability
 */
async function fetchExchangeRate(): Promise<number> {
  const apis = [
    {
      url: "https://open.er-api.com/v6/latest/USD",
      extract: (data: { rates?: { EGP?: number } }) => data.rates?.EGP,
    },
    {
      url: "https://api.exchangerate-api.com/v4/latest/USD",
      extract: (data: { rates?: { EGP?: number } }) => data.rates?.EGP,
    },
  ];

  for (const api of apis) {
    try {
      const response = await fetch(api.url, {
        signal: AbortSignal.timeout(8000),
      });

      if (response.ok) {
        const data = await response.json();
        const rate = api.extract(data);
        if (rate && rate > 0) {
          return rate;
        }
      }
    } catch {
      continue;
    }
  }

  // Return approximate rate as fallback
  return 50;
}

/**
 * Fetch from GoldPriceZ API (free, generous limits)
 * Returns prices in various currencies with karat support
 * API: https://goldpricez.com/about/api
 */
async function fetchFromGoldPriceZ(): Promise<{
  gold24k: number;
  gold21k: number;
  gold18k: number;
  silver999: number;
  silver925: number;
  usdToEgp: number;
} | null> {
  try {
    // GoldPriceZ provides gold prices in EGP directly
    const response = await fetch(
      "https://goldpricez.com/api/rates/currency/egp/measure/gram",
      {
        signal: AbortSignal.timeout(10000),
        headers: {
          Accept: "application/json",
        },
      }
    );

    if (!response.ok) {
      return null;
    }

    const data = await response.json();

    // GoldPriceZ returns prices for different karats
    if (data.gold_24k && data.gold_21k && data.gold_18k) {
      // Get exchange rate from the response or fetch separately
      const usdToEgp = data.usd_egp || (await fetchExchangeRate());

      return {
        gold24k: parseFloat(data.gold_24k),
        gold21k: parseFloat(data.gold_21k),
        gold18k: parseFloat(data.gold_18k),
        silver999: parseFloat(data.silver_999) || parseFloat(data.silver) || 0,
        silver925: parseFloat(data.silver_925) || 0,
        usdToEgp,
      };
    }

    return null;
  } catch {
    return null;
  }
}

/**
 * Fetch from GoldAPI.io (requires API key, native EGP support)
 * 100 free requests/month, 2-second update intervals
 * API: https://www.goldapi.io/
 */
async function fetchFromGoldAPI(
  apiKey: string
): Promise<{
  gold24k: number;
  gold21k: number;
  gold18k: number;
  silver999: number;
  silver925: number;
  usdToEgp: number;
} | null> {
  try {
    // Fetch gold price in EGP
    const goldResponse = await fetch("https://www.goldapi.io/api/XAU/EGP", {
      headers: {
        "x-access-token": apiKey,
        "Content-Type": "application/json",
      },
      signal: AbortSignal.timeout(10000),
    });

    if (!goldResponse.ok) {
      return null;
    }

    const goldData = await goldResponse.json();

    // GoldAPI returns price_gram_24k, price_gram_21k, etc.
    if (goldData.price_gram_24k) {
      // Fetch silver separately
      const silverResponse = await fetch("https://www.goldapi.io/api/XAG/EGP", {
        headers: {
          "x-access-token": apiKey,
          "Content-Type": "application/json",
        },
        signal: AbortSignal.timeout(10000),
      });

      let silver999 = 0;
      let silver925 = 0;

      if (silverResponse.ok) {
        const silverData = await silverResponse.json();
        silver999 = silverData.price_gram_24k || silverData.price / TROY_OUNCE_TO_GRAMS;
        silver925 = silver999 * 0.925;
      }

      return {
        gold24k: goldData.price_gram_24k,
        gold21k: goldData.price_gram_21k || goldData.price_gram_24k * 0.875,
        gold18k: goldData.price_gram_18k || goldData.price_gram_24k * 0.75,
        silver999,
        silver925,
        usdToEgp: goldData.exchange_rate || 50,
      };
    }

    return null;
  } catch {
    return null;
  }
}

/**
 * Fetch from metals.live (free, no API key)
 * Returns spot prices in USD per troy ounce
 */
async function fetchFromMetalsLive(): Promise<{
  goldUSD: number;
  silverUSD: number;
} | null> {
  try {
    const response = await fetch("https://api.metals.live/v1/spot", {
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      return null;
    }

    const data = await response.json();

    const goldData = data.find(
      (item: { metal: string }) => item.metal === "gold"
    );
    const silverData = data.find(
      (item: { metal: string }) => item.metal === "silver"
    );

    if (goldData?.price && silverData?.price) {
      return {
        goldUSD: goldData.price, // USD per troy ounce
        silverUSD: silverData.price, // USD per troy ounce
      };
    }

    return null;
  } catch {
    return null;
  }
}

/**
 * Main function to fetch current metal prices
 * Implements multiple API fallbacks and caching
 *
 * @param apiKey - Optional API key for GoldAPI.io
 * @param forceRefresh - Bypass cache and fetch fresh prices
 * @returns MetalPrices object with gold and silver prices in EGP per gram
 */
export async function fetchMetalPrices(
  apiKey?: string,
  forceRefresh = false
): Promise<MetalPrices> {
  // Check cache first (unless force refresh)
  if (!forceRefresh) {
    const cached = getCachedPrices();
    if (cached) {
      return cached;
    }
  }

  // Try GoldPriceZ first (free, generous limits, native EGP)
  const goldPriceZData = await fetchFromGoldPriceZ();
  if (goldPriceZData) {
    const prices: MetalPrices = {
      gold: goldPriceZData.gold24k,
      gold21k: goldPriceZData.gold21k,
      gold18k: goldPriceZData.gold18k,
      silver: goldPriceZData.silver999 || goldPriceZData.silver925 / 0.925,
      silver925: goldPriceZData.silver925 || goldPriceZData.silver999 * 0.925,
      timestamp: Date.now(),
      usdToEgp: goldPriceZData.usdToEgp,
      source: "goldpricez",
    };

    cachePrices(prices);
    return prices;
  }

  // Try GoldAPI.io if API key is provided
  if (apiKey) {
    const goldAPIData = await fetchFromGoldAPI(apiKey);
    if (goldAPIData) {
      const prices: MetalPrices = {
        gold: goldAPIData.gold24k,
        gold21k: goldAPIData.gold21k,
        gold18k: goldAPIData.gold18k,
        silver: goldAPIData.silver999,
        silver925: goldAPIData.silver925,
        timestamp: Date.now(),
        usdToEgp: goldAPIData.usdToEgp,
        source: "goldapi",
      };

      cachePrices(prices);
      return prices;
    }
  }

  // Try metals.live and convert to EGP
  const metalsLiveData = await fetchFromMetalsLive();
  if (metalsLiveData) {
    const usdToEgp = await fetchExchangeRate();

    // Convert from USD per troy ounce to EGP per gram
    const gold24kPerGram =
      (metalsLiveData.goldUSD / TROY_OUNCE_TO_GRAMS) * usdToEgp;
    const silver999PerGram =
      (metalsLiveData.silverUSD / TROY_OUNCE_TO_GRAMS) * usdToEgp;

    const prices: MetalPrices = {
      gold: gold24kPerGram,
      gold21k: gold24kPerGram * 0.875,
      gold18k: gold24kPerGram * 0.75,
      silver: silver999PerGram,
      silver925: silver999PerGram * 0.925,
      timestamp: Date.now(),
      usdToEgp,
      source: "metals.live",
    };

    cachePrices(prices);
    return prices;
  }

  // Return expired cache if available
  const expiredCache = getExpiredCache();
  if (expiredCache) {
    return { ...expiredCache, timestamp: Date.now() };
  }

  // Last resort: return fallback prices
  return {
    ...FALLBACK_PRICES,
    timestamp: Date.now(),
  };
}

/**
 * Clear the price cache
 */
export function clearPriceCache(): void {
  if (typeof window === "undefined") return;

  try {
    localStorage.removeItem(CACHE_KEY);
  } catch {
    // Ignore errors
  }
}

/**
 * Check if prices are from cache
 */
export function isPricesFromCache(): boolean {
  return getCachedPrices() !== null;
}

/**
 * Get the display name for a price source
 */
export function getPriceSourceName(
  source: MetalPrices["source"],
  language: "en" | "ar"
): string {
  const names: Record<MetalPrices["source"], { en: string; ar: string }> = {
    goldpricez: { en: "GoldPriceZ", ar: "GoldPriceZ" },
    goldapi: { en: "GoldAPI.io", ar: "GoldAPI.io" },
    "metals.live": { en: "Metals.live", ar: "Metals.live" },
    fallback: {
      en: "Estimated Prices",
      ar: "أسعار تقديرية",
    },
  };

  return names[source][language];
}
