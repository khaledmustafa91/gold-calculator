"use client";

import { CalculationResult, Translations, Language } from "@/lib/types";
import { formatEGP, formatWeight } from "@/lib/calculations";

interface ResultsDisplayProps {
  results: CalculationResult | null;
  t: Translations;
  language: Language;
}

export function ResultsDisplay({ results, t, language }: ResultsDisplayProps) {
  if (!results) {
    return (
      <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50">
        <div className="text-center text-gray-400">
          <svg
            className="w-16 h-16 mx-auto mb-4 opacity-50"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
            />
          </svg>
          <p>{language === "ar" ? "أدخل الأوزان لحساب القيمة" : "Enter weights to calculate value"}</p>
        </div>
      </div>
    );
  }

  const hasGold = results.goldValue > 0;
  const hasSilver = results.silverValue > 0;

  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
      <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <svg
          className="w-6 h-6 text-green-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        {t.results}
      </h2>

      <div className="space-y-4">
        {/* Gold Value */}
        {hasGold && (
          <div className="bg-gradient-to-r from-amber-50 to-amber-100/50 rounded-xl p-4 border border-amber-200">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="text-xl">🥇</span>
                <div>
                  <div className="font-medium text-amber-800">{t.goldValue}</div>
                  <div className="text-sm text-amber-600">
                    {t.pureWeight}: {formatWeight(results.goldPureWeight, language)} {t.grams}
                  </div>
                </div>
              </div>
              <div className="text-xl font-bold text-amber-900">
                {formatEGP(results.goldValue, language)}
              </div>
            </div>
          </div>
        )}

        {/* Silver Value */}
        {hasSilver && (
          <div className="bg-gradient-to-r from-slate-50 to-slate-100/50 rounded-xl p-4 border border-slate-200">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="text-xl">🥈</span>
                <div>
                  <div className="font-medium text-slate-700">{t.silverValue}</div>
                  <div className="text-sm text-slate-500">
                    {t.pureWeight}: {formatWeight(results.silverPureWeight, language)} {t.grams}
                  </div>
                </div>
              </div>
              <div className="text-xl font-bold text-slate-800">
                {formatEGP(results.silverValue, language)}
              </div>
            </div>
          </div>
        )}

        {/* Total Value */}
        <div className="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl p-5 mt-4">
          <div className="flex justify-between items-center text-white">
            <div className="flex items-center gap-2">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="font-semibold text-lg">{t.totalValue}</span>
            </div>
            <div className="text-2xl font-bold">
              {formatEGP(results.totalValue, language)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
