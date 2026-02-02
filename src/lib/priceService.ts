import { MetalPrices } from "./types";
import { CACHE_KEY, CACHE_DURATION } from "./constants";

/**
 * Price Service for fetching gold and silver prices
 *
 * This service fetches metal prices from free APIs and converts them to EGP.
 * It implements caching to avoid excessive API calls and handles rate limits.
 *
 * API Sources (in order of preference):
 * 1. GoldAPI.io (free tier with API key)
 * 2. Metals.live (free, no API key needed)
 * 3. Fallback to cached/demo prices
 *
 * Price Conversion:
 * - APIs typically return prices in USD per troy ounce
 * - 1 troy ounce = 31.1035 grams
 * - Price per gram (USD) = Price per troy ounce / 31.1035
 * - Price per gram (EGP) = Price per gram (USD) × USD/EGP exchange rate
 */

const TROY_OUNCE_TO_GRAMS = 31.1035;

// Demo/fallback prices (approximate market values)
// These are used when APIs are unavailable
const FALLBACK_PRICES: MetalPrices = {
  gold: 3800, // Approximate gold price per gram in EGP
  silver: 45, // Approximate silver price per gram in EGP
  timestamp: Date.now(),
  usdToEgp: 50, // Approximate exchange rate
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

    // Check if cache is still valid
    if (Date.now() - prices.timestamp < CACHE_DURATION) {
      return prices;
    }

    return null;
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
    // Storage might be full or disabled
    console.warn("Failed to cache prices");
  }
}

/**
 * Fetch exchange rate from a free API
 * Using exchangerate-api.com free tier
 */
async function fetchExchangeRate(): Promise<number> {
  try {
    // Using the free exchangerate.host API
    const response = await fetch(
      "https://api.exchangerate.host/latest?base=USD&symbols=EGP",
      { signal: AbortSignal.timeout(10000) }
    );

    if (!response.ok) {
      throw new Error("Exchange rate API failed");
    }

    const data = await response.json();

    if (data.success && data.rates?.EGP) {
      return data.rates.EGP;
    }

    // Try alternative free API
    const altResponse = await fetch(
      "https://open.er-api.com/v6/latest/USD",
      { signal: AbortSignal.timeout(10000) }
    );

    if (altResponse.ok) {
      const altData = await altResponse.json();
      if (altData.rates?.EGP) {
        return altData.rates.EGP;
      }
    }

    throw new Error("Could not fetch exchange rate");
  } catch {
    // Return approximate rate as fallback
    return 50; // Approximate USD to EGP rate
  }
}

/**
 * Fetch metal prices from metals.live (free, no API key)
 * Returns prices in USD per troy ounce
 */
async function fetchFromMetalsLive(): Promise<{ gold: number; silver: number } | null> {
  try {
    const response = await fetch("https://api.metals.live/v1/spot", {
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      return null;
    }

    const data = await response.json();

    // metals.live returns an array of objects with metal data
    const goldData = data.find((item: { metal: string }) => item.metal === "gold");
    const silverData = data.find((item: { metal: string }) => item.metal === "silver");

    if (goldData?.price && silverData?.price) {
      return {
        gold: goldData.price, // USD per troy ounce
        silver: silverData.price, // USD per troy ounce
      };
    }

    return null;
  } catch {
    return null;
  }
}

/**
 * Fetch metal prices from GoldAPI.io (requires free API key)
 * This is a backup option if user provides an API key
 */
async function fetchFromGoldAPI(apiKey: string): Promise<{ gold: number; silver: number } | null> {
  try {
    const goldResponse = await fetch("https://www.goldapi.io/api/XAU/USD", {
      headers: {
        "x-access-token": apiKey,
      },
      signal: AbortSignal.timeout(10000),
    });

    const silverResponse = await fetch("https://www.goldapi.io/api/XAG/USD", {
      headers: {
        "x-access-token": apiKey,
      },
      signal: AbortSignal.timeout(10000),
    });

    if (!goldResponse.ok || !silverResponse.ok) {
      return null;
    }

    const goldData = await goldResponse.json();
    const silverData = await silverResponse.json();

    if (goldData.price && silverData.price) {
      return {
        gold: goldData.price,
        silver: silverData.price,
      };
    }

    return null;
  } catch {
    return null;
  }
}

/**
 * Main function to fetch current metal prices
 * Implements caching and fallback strategies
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

  // Try to fetch fresh prices
  let metalPricesUSD: { gold: number; silver: number } | null = null;

  // Try GoldAPI if API key is provided
  if (apiKey) {
    metalPricesUSD = await fetchFromGoldAPI(apiKey);
  }

  // Try metals.live (free, no API key)
  if (!metalPricesUSD) {
    metalPricesUSD = await fetchFromMetalsLive();
  }

  // If we got prices, convert to EGP per gram
  if (metalPricesUSD) {
    const usdToEgp = await fetchExchangeRate();

    // Convert from USD per troy ounce to EGP per gram
    // Formula: pricePerGram (EGP) = pricePerOunce (USD) / 31.1035 × USD/EGP rate
    const goldPricePerGram = (metalPricesUSD.gold / TROY_OUNCE_TO_GRAMS) * usdToEgp;
    const silverPricePerGram = (metalPricesUSD.silver / TROY_OUNCE_TO_GRAMS) * usdToEgp;

    const prices: MetalPrices = {
      gold: goldPricePerGram,
      silver: silverPricePerGram,
      timestamp: Date.now(),
      usdToEgp,
    };

    // Cache the prices
    cachePrices(prices);

    return prices;
  }

  // Return cached prices if available (even if expired)
  const expiredCache = getCachedPrices();
  if (expiredCache) {
    return expiredCache;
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
