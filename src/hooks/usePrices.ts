"use client";

import { useState, useEffect, useCallback } from "react";
import { MetalPrices } from "@/lib/types";
import { fetchMetalPrices, clearPriceCache } from "@/lib/priceService";

interface UsePricesResult {
  prices: MetalPrices | null;
  loading: boolean;
  error: string | null;
  refetch: (forceRefresh?: boolean) => Promise<void>;
}

/**
 * Custom hook for fetching and managing metal prices
 * Handles loading states, errors, and cache management
 */
export function usePrices(): UsePricesResult {
  const [prices, setPrices] = useState<MetalPrices | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPrices = useCallback(async (forceRefresh = false) => {
    setLoading(true);
    setError(null);

    try {
      if (forceRefresh) {
        clearPriceCache();
      }
      const newPrices = await fetchMetalPrices(undefined, forceRefresh);
      setPrices(newPrices);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch prices");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPrices();
  }, [fetchPrices]);

  return {
    prices,
    loading,
    error,
    refetch: fetchPrices,
  };
}
