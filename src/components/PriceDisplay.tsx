"use client";

import { MetalPrices, Translations } from "@/lib/types";
import { formatEGP } from "@/lib/calculations";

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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        {/* Gold Price */}
        <div className="bg-gradient-to-br from-amber-100 to-amber-50 rounded-xl p-4 border border-amber-200">
          <div className="flex items-center gap-2 text-amber-800 mb-2">
            <span className="text-2xl">🥇</span>
            <span className="font-medium">{t.goldPrice}</span>
          </div>
          <div className="text-2xl font-bold text-amber-900">
            {formatEGP(prices.gold, language)}
          </div>
          <div className="text-sm text-amber-700">{t.perGram}</div>
        </div>

        {/* Silver Price */}
        <div className="bg-gradient-to-br from-slate-100 to-slate-50 rounded-xl p-4 border border-slate-200">
          <div className="flex items-center gap-2 text-slate-700 mb-2">
            <span className="text-2xl">🥈</span>
            <span className="font-medium">{t.silverPrice}</span>
          </div>
          <div className="text-2xl font-bold text-slate-800">
            {formatEGP(prices.silver, language)}
          </div>
          <div className="text-sm text-slate-600">{t.perGram}</div>
        </div>
      </div>

      {/* Exchange Rate & Last Updated */}
      <div className="flex flex-wrap justify-between items-center text-sm text-gray-500 pt-4 border-t border-gray-200">
        <div>
          {t.exchangeRate}: 1 {t.usd} = {prices.usdToEgp.toFixed(2)} {t.egp}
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
