"use client";

import {
  EgyptianPricingOptions,
  MakingChargePreset,
  Translations,
  Language,
} from "@/lib/types";
import { EGYPTIAN_MARKET } from "@/lib/constants";

interface EgyptianPricingPanelProps {
  pricingOptions: EgyptianPricingOptions;
  onPricingChange: (
    key: keyof EgyptianPricingOptions,
    value: boolean | number
  ) => void;
  onProductTypeChange: (presetIndex: number) => void;
  presets: MakingChargePreset[];
  t: Translations;
  language: Language;
}

export function EgyptianPricingPanel({
  pricingOptions,
  onPricingChange,
  onProductTypeChange,
  presets,
  t,
  language,
}: EgyptianPricingPanelProps) {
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
            d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        {t.egyptianMarketCosts}
      </h2>

      <div className="space-y-6">
        {/* Making Charges Toggle */}
        <div className="flex items-center justify-between">
          <label
            htmlFor="include-making"
            className="text-gray-700 font-medium cursor-pointer"
          >
            {t.includeMakingCharges}
          </label>
          <button
            id="include-making"
            role="switch"
            aria-checked={pricingOptions.includeMakingCharges}
            onClick={() =>
              onPricingChange(
                "includeMakingCharges",
                !pricingOptions.includeMakingCharges
              )
            }
            className={`relative w-12 h-6 rounded-full transition-colors ${
              pricingOptions.includeMakingCharges
                ? "bg-amber-500"
                : "bg-gray-300"
            }`}
          >
            <span
              className={`absolute top-0.5 ${
                pricingOptions.includeMakingCharges
                  ? language === "ar"
                    ? "left-0.5"
                    : "right-0.5"
                  : language === "ar"
                  ? "right-0.5"
                  : "left-0.5"
              } w-5 h-5 bg-white rounded-full shadow transition-all`}
            />
          </button>
        </div>

        {/* Making Charges Options */}
        {pricingOptions.includeMakingCharges && (
          <div className="space-y-4 animate-fadeIn pl-4 border-l-2 border-amber-200">
            {/* Product Type Preset */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                {t.productType}
              </label>
              <select
                value={presets.findIndex(
                  (p) => p.default === pricingOptions.makingChargePerGram
                )}
                onChange={(e) => onProductTypeChange(parseInt(e.target.value))}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
              >
                {presets.map((preset, index) => (
                  <option key={index} value={index}>
                    {language === "ar" ? preset.labelAr : preset.label} (
                    {preset.min}-{preset.max} {t.egp})
                  </option>
                ))}
              </select>
            </div>

            {/* Custom Making Charge */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                {t.makingChargePerGram} ({t.egp})
              </label>
              <input
                type="number"
                value={pricingOptions.makingChargePerGram}
                onChange={(e) =>
                  onPricingChange(
                    "makingChargePerGram",
                    parseFloat(e.target.value) || 0
                  )
                }
                min="0"
                max="500"
                step="5"
                className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>
          </div>
        )}

        {/* Hallmark Fee Toggle */}
        <div className="flex items-center justify-between">
          <label
            htmlFor="include-hallmark"
            className="text-gray-700 font-medium cursor-pointer"
          >
            {t.includeHallmarkFee}
          </label>
          <button
            id="include-hallmark"
            role="switch"
            aria-checked={pricingOptions.includeHallmarkFee}
            onClick={() =>
              onPricingChange(
                "includeHallmarkFee",
                !pricingOptions.includeHallmarkFee
              )
            }
            className={`relative w-12 h-6 rounded-full transition-colors ${
              pricingOptions.includeHallmarkFee ? "bg-amber-500" : "bg-gray-300"
            }`}
          >
            <span
              className={`absolute top-0.5 ${
                pricingOptions.includeHallmarkFee
                  ? language === "ar"
                    ? "left-0.5"
                    : "right-0.5"
                  : language === "ar"
                  ? "right-0.5"
                  : "left-0.5"
              } w-5 h-5 bg-white rounded-full shadow transition-all`}
            />
          </button>
        </div>

        {/* Hallmark Fee Options */}
        {pricingOptions.includeHallmarkFee && (
          <div className="animate-fadeIn pl-4 border-l-2 border-amber-200">
            <label className="block text-sm font-medium text-gray-600 mb-2">
              {t.hallmarkFee} ({t.egp}/
              {language === "ar" ? "جرام" : "gram"})
            </label>
            <input
              type="number"
              value={pricingOptions.hallmarkFeePerGram}
              onChange={(e) =>
                onPricingChange(
                  "hallmarkFeePerGram",
                  parseFloat(e.target.value) || 0
                )
              }
              min={EGYPTIAN_MARKET.HALLMARK_FEE_MIN}
              max={EGYPTIAN_MARKET.HALLMARK_FEE_MAX}
              step="1"
              className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
            <p className="text-xs text-gray-500 mt-1">
              {language === "ar"
                ? `(${EGYPTIAN_MARKET.HALLMARK_FEE_MIN}-${EGYPTIAN_MARKET.HALLMARK_FEE_MAX} ج.م حسب هيئة الدمغة)`
                : `(${EGYPTIAN_MARKET.HALLMARK_FEE_MIN}-${EGYPTIAN_MARKET.HALLMARK_FEE_MAX} EGP per Egyptian Stamp Authority)`}
            </p>
          </div>
        )}

        {/* VAT Toggle */}
        <div className="flex items-center justify-between">
          <label
            htmlFor="include-vat"
            className="text-gray-700 font-medium cursor-pointer"
          >
            {t.includeVAT}
          </label>
          <button
            id="include-vat"
            role="switch"
            aria-checked={pricingOptions.includeVAT}
            onClick={() =>
              onPricingChange("includeVAT", !pricingOptions.includeVAT)
            }
            className={`relative w-12 h-6 rounded-full transition-colors ${
              pricingOptions.includeVAT ? "bg-amber-500" : "bg-gray-300"
            }`}
          >
            <span
              className={`absolute top-0.5 ${
                pricingOptions.includeVAT
                  ? language === "ar"
                    ? "left-0.5"
                    : "right-0.5"
                  : language === "ar"
                  ? "right-0.5"
                  : "left-0.5"
              } w-5 h-5 bg-white rounded-full shadow transition-all`}
            />
          </button>
        </div>

        {pricingOptions.includeVAT && !pricingOptions.includeMakingCharges && (
          <p className="text-xs text-amber-600 animate-fadeIn">
            {language === "ar"
              ? "ملاحظة: الضريبة تُطبق على المصنعية فقط. قم بتفعيل المصنعية لحساب الضريبة."
              : "Note: VAT applies to making charges only. Enable making charges to calculate VAT."}
          </p>
        )}
      </div>
    </div>
  );
}
