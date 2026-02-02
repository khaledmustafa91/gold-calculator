"use client";

import { MetalPrices, Translations } from "@/lib/types";
import { formatEGP, calculateGoldPoundPrice } from "@/lib/calculations";
import { getPriceSourceName } from "@/lib/priceService";

interface PriceDisplayProps {
  prices: MetalPrices | null;
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  t: Translations;
  language: "en" | "ar";
}

export function PriceDisplay({
  prices,
  loading,
  error,
  onRetry,
  t,
  language,
}: PriceDisplayProps) {
  const formatDate = (timestamp: number) => {
    return new Intl.DateTimeFormat(language === "ar" ? "ar-EG" : "en-EG", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(timestamp));
  };

  if (loading) {
    return (
      <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
        <div className="flex items-center justify-center gap-3 text-gray-500">
          <svg
            className="animate-spin h-5 w-5"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          <span>{t.loading}</span>
        </div>
      </div>
    );
  }

  if (error && !prices) {
    return (
      <div className="bg-red-50 rounded-2xl p-6 shadow-lg border border-red-200">
        <div className="flex flex-col items-center gap-3 text-red-600">
          <span>{t.error}</span>
          <button
            onClick={onRetry}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            {t.retry}
          </button>
        </div>
      </div>
    );
  }

  if (!prices) return null;

  const goldPoundPrice = calculateGoldPoundPrice(prices, false);

  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
      <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <svg
          className="w-5 h-5 text-amber-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
          />
        </svg>
        {t.currentPrices}
      </h2>

      {/* Gold Prices by Karat */}
      <div className="mb-4">
        <h3 className="text-sm font-medium text-gray-600 mb-2 flex items-center gap-2">
          <span className="text-lg">🥇</span> {t.goldPrice}
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {/* 21K - Most common in Egypt */}
          <div className="bg-gradient-to-br from-amber-100 to-amber-50 rounded-xl p-3 border-2 border-amber-300">
            <div className="text-xs text-amber-600 font-medium">{t.karat21}</div>
            <div className="text-lg font-bold text-amber-900">
              {formatEGP(prices.gold21k, language)}
            </div>
            <div className="text-xs text-amber-600">{t.perGram}</div>
          </div>

          {/* 24K */}
          <div className="bg-gradient-to-br from-amber-50 to-white rounded-xl p-3 border border-amber-200">
            <div className="text-xs text-amber-600 font-medium">{t.karat24}</div>
            <div className="text-lg font-bold text-amber-800">
              {formatEGP(prices.gold, language)}
            </div>
            <div className="text-xs text-amber-500">{t.perGram}</div>
          </div>

          {/* 18K */}
          <div className="bg-gradient-to-br from-amber-50 to-white rounded-xl p-3 border border-amber-200">
            <div className="text-xs text-amber-600 font-medium">{t.karat18}</div>
            <div className="text-lg font-bold text-amber-800">
              {formatEGP(prices.gold18k, language)}
            </div>
            <div className="text-xs text-amber-500">{t.perGram}</div>
          </div>

          {/* Gold Pound */}
          <div className="bg-gradient-to-br from-yellow-100 to-amber-50 rounded-xl p-3 border border-yellow-300">
            <div className="text-xs text-yellow-700 font-medium">{t.goldPound}</div>
            <div className="text-lg font-bold text-yellow-800">
              {formatEGP(goldPoundPrice, language)}
            </div>
            <div className="text-xs text-yellow-600">8g × 21K</div>
          </div>
        </div>
      </div>

      {/* Silver Prices */}
      <div className="mb-4">
        <h3 className="text-sm font-medium text-gray-600 mb-2 flex items-center gap-2">
          <span className="text-lg">🥈</span> {t.silverPrice}
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {/* 999 Fine */}
          <div className="bg-gradient-to-br from-slate-100 to-slate-50 rounded-xl p-3 border border-slate-200">
            <div className="text-xs text-slate-600 font-medium">999 Fine</div>
            <div className="text-lg font-bold text-slate-800">
              {formatEGP(prices.silver, language)}
            </div>
            <div className="text-xs text-slate-500">{t.perGram}</div>
          </div>

          {/* 925 Sterling */}
          <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-3 border border-slate-200">
            <div className="text-xs text-slate-600 font-medium">{t.sterling925}</div>
            <div className="text-lg font-bold text-slate-800">
              {formatEGP(prices.silver925, language)}
            </div>
            <div className="text-xs text-slate-500">{t.perGram}</div>
          </div>
        </div>
      </div>

      {/* Exchange Rate, Source & Last Updated */}
      <div className="flex flex-wrap justify-between items-center text-sm text-gray-500 pt-4 border-t border-gray-200 gap-2">
        <div className="flex flex-wrap gap-3">
          <span>
            {t.exchangeRate}: 1 {t.usd} = {prices.usdToEgp.toFixed(2)} {t.egp}
          </span>
          <span className="text-gray-300">|</span>
          <span>
            {t.priceSource}: {getPriceSourceName(prices.source, language)}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span>{t.lastUpdated}:</span>
          <span>{formatDate(prices.timestamp)}</span>
          <button
            onClick={onRetry}
            className="p-1 hover:bg-gray-200 rounded-full transition-colors"
            title={t.retry}
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
