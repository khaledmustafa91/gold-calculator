"use client";

import {
  CalculationResult,
  Translations,
  Language,
  MetalPrices,
  EgyptianPricingOptions,
} from "@/lib/types";
import { formatEGP, formatWeight } from "@/lib/calculations";
import { EGYPTIAN_MARKET } from "@/lib/constants";

interface ResultsDisplayProps {
  results: CalculationResult | null;
  prices: MetalPrices | null;
  pricingOptions: EgyptianPricingOptions;
  t: Translations;
  language: Language;
}

export function ResultsDisplay({
  results,
  prices,
  pricingOptions,
  t,
  language,
}: ResultsDisplayProps) {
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
          <p>
            {language === "ar"
              ? "أدخل الأوزان لحساب القيمة"
              : "Enter weights to calculate value"}
          </p>
        </div>
      </div>
    );
  }

  const hasGold = results.goldValue > 0;
  const hasSilver = results.silverValue > 0;
  const hasEgyptianCosts =
    pricingOptions.includeMakingCharges || pricingOptions.includeHallmarkFee;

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
        {/* Gold Section */}
        {hasGold && (
          <div className="bg-gradient-to-r from-amber-50 to-amber-100/50 rounded-xl p-4 border border-amber-200">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl">🥇</span>
              <span className="font-semibold text-amber-800">{t.goldSection}</span>
              <span className="text-sm text-amber-600">
                ({formatWeight(results.goldWeight, language)} {t.grams})
              </span>
            </div>

            {/* Base Metal Value */}
            <div className="flex justify-between items-center py-2 border-b border-amber-200/50">
              <span className="text-amber-700">{t.baseMetalValue}</span>
              <span className="font-medium text-amber-800">
                {formatEGP(results.goldValue, language)}
              </span>
            </div>

            {/* Making Charges */}
            {results.goldMakingCharges > 0 && (
              <div className="flex justify-between items-center py-2 border-b border-amber-200/50">
                <span className="text-amber-700">{t.makingCharges}</span>
                <span className="font-medium text-amber-800">
                  {formatEGP(results.goldMakingCharges, language)}
                </span>
              </div>
            )}

            {/* Hallmark Fee */}
            {results.goldHallmarkFee > 0 && (
              <div className="flex justify-between items-center py-2 border-b border-amber-200/50">
                <span className="text-amber-700">{t.hallmarkFee}</span>
                <span className="font-medium text-amber-800">
                  {formatEGP(results.goldHallmarkFee, language)}
                </span>
              </div>
            )}

            {/* VAT */}
            {results.goldVAT > 0 && (
              <div className="flex justify-between items-center py-2 border-b border-amber-200/50">
                <span className="text-amber-700">{t.vat}</span>
                <span className="font-medium text-amber-800">
                  {formatEGP(results.goldVAT, language)}
                </span>
              </div>
            )}

            {/* Gold Total */}
            <div className="flex justify-between items-center pt-3">
              <span className="font-semibold text-amber-800">{t.goldValue}</span>
              <span className="text-xl font-bold text-amber-900">
                {formatEGP(results.goldTotalValue, language)}
              </span>
            </div>

            {/* Gold Pound Equivalent */}
            {results.goldPoundEquivalent > 0 && (
              <div className="mt-3 pt-3 border-t border-amber-200">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-amber-600">
                    {t.goldPoundEquivalent} {t.goldPound}
                  </span>
                  <span className="font-medium text-amber-700">
                    {results.goldPoundEquivalent.toFixed(2)}{" "}
                    {language === "ar" ? "جنيه ذهب" : "Gold Pounds"}
                  </span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Silver Section */}
        {hasSilver && (
          <div className="bg-gradient-to-r from-slate-50 to-slate-100/50 rounded-xl p-4 border border-slate-200">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl">🥈</span>
              <span className="font-semibold text-slate-700">{t.silverSection}</span>
              <span className="text-sm text-slate-500">
                ({formatWeight(results.silverWeight, language)} {t.grams})
              </span>
            </div>

            {/* Base Metal Value */}
            <div className="flex justify-between items-center py-2 border-b border-slate-200/50">
              <span className="text-slate-600">{t.baseMetalValue}</span>
              <span className="font-medium text-slate-700">
                {formatEGP(results.silverValue, language)}
              </span>
            </div>

            {/* Making Charges */}
            {results.silverMakingCharges > 0 && (
              <div className="flex justify-between items-center py-2 border-b border-slate-200/50">
                <span className="text-slate-600">{t.makingCharges}</span>
                <span className="font-medium text-slate-700">
                  {formatEGP(results.silverMakingCharges, language)}
                </span>
              </div>
            )}

            {/* Hallmark Fee */}
            {results.silverHallmarkFee > 0 && (
              <div className="flex justify-between items-center py-2 border-b border-slate-200/50">
                <span className="text-slate-600">{t.hallmarkFee}</span>
                <span className="font-medium text-slate-700">
                  {formatEGP(results.silverHallmarkFee, language)}
                </span>
              </div>
            )}

            {/* VAT */}
            {results.silverVAT > 0 && (
              <div className="flex justify-between items-center py-2 border-b border-slate-200/50">
                <span className="text-slate-600">{t.vat}</span>
                <span className="font-medium text-slate-700">
                  {formatEGP(results.silverVAT, language)}
                </span>
              </div>
            )}

            {/* Silver Total */}
            <div className="flex justify-between items-center pt-3">
              <span className="font-semibold text-slate-700">{t.silverValue}</span>
              <span className="text-xl font-bold text-slate-800">
                {formatEGP(results.silverTotalValue, language)}
              </span>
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

          {/* Show breakdown note if Egyptian costs are included */}
          {hasEgyptianCosts && (
            <div className="mt-3 pt-3 border-t border-white/20 text-white/80 text-sm">
              {language === "ar"
                ? "يشمل: المعدن + المصنعية + الدمغة + الضريبة"
                : "Includes: Metal + Making + Hallmark + VAT"}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
