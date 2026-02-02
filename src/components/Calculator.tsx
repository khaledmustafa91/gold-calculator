"use client";

import { useState, useMemo } from "react";
import { usePrices } from "@/hooks/usePrices";
import { useLanguage } from "@/hooks/useLanguage";
import {
  calculateMetalValues,
  getDefaultPricingOptions,
} from "@/lib/calculations";
import {
  GOLD_PURITY_OPTIONS,
  SILVER_PURITY_OPTIONS,
  MAKING_CHARGE_PRESETS,
  EGYPTIAN_MARKET,
} from "@/lib/constants";
import { CalculationResult, EgyptianPricingOptions } from "@/lib/types";
import { LanguageToggle } from "./LanguageToggle";
import { PriceDisplay } from "./PriceDisplay";
import { MetalInput } from "./MetalInput";
import { ResultsDisplay } from "./ResultsDisplay";
import { EgyptianPricingPanel } from "./EgyptianPricingPanel";

export function Calculator() {
  const { prices, loading, error, refetch } = usePrices();
  const { language, t, toggleLanguage, isRTL } = useLanguage();

  // Gold state
  const [goldWeight, setGoldWeight] = useState("");
  const [goldPurity, setGoldPurity] = useState(87.5); // Default to 21K (most common in Egypt)
  const [goldCustomPurity, setGoldCustomPurity] = useState("");

  // Silver state
  const [silverWeight, setSilverWeight] = useState("");
  const [silverPurity, setSilverPurity] = useState(92.5); // Default to 925 Sterling
  const [silverCustomPurity, setSilverCustomPurity] = useState("");

  // Egyptian pricing options
  const [pricingOptions, setPricingOptions] = useState<EgyptianPricingOptions>(
    getDefaultPricingOptions()
  );

  // Handle pricing option changes
  const handlePricingChange = (
    key: keyof EgyptianPricingOptions,
    value: boolean | number
  ) => {
    setPricingOptions((prev) => ({ ...prev, [key]: value }));
  };

  // Handle product type preset selection
  const handleProductTypeChange = (presetIndex: number) => {
    const preset = MAKING_CHARGE_PRESETS[presetIndex];
    if (preset) {
      setPricingOptions((prev) => ({
        ...prev,
        makingChargePerGram: preset.default,
      }));
    }
  };

  // Calculate results whenever inputs or prices change
  const results: CalculationResult | null = useMemo(() => {
    if (!prices) return null;

    const goldWeightNum = parseFloat(goldWeight) || 0;
    const silverWeightNum = parseFloat(silverWeight) || 0;

    // If no weights entered, don't show results
    if (goldWeightNum === 0 && silverWeightNum === 0) {
      return null;
    }

    // Get effective purity (use custom if selected)
    const effectiveGoldPurity =
      goldPurity === -1 ? parseFloat(goldCustomPurity) || 0 : goldPurity;
    const effectiveSilverPurity =
      silverPurity === -1 ? parseFloat(silverCustomPurity) || 0 : silverPurity;

    return calculateMetalValues(
      goldWeightNum,
      effectiveGoldPurity,
      silverWeightNum,
      effectiveSilverPurity,
      prices,
      pricingOptions
    );
  }, [
    goldWeight,
    goldPurity,
    goldCustomPurity,
    silverWeight,
    silverPurity,
    silverCustomPurity,
    prices,
    pricingOptions,
  ]);

  return (
    <div
      className={`min-h-screen py-8 px-4 ${isRTL ? "rtl" : "ltr"}`}
      dir={isRTL ? "rtl" : "ltr"}
    >
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="text-center mb-8">
          <div className="flex justify-end mb-4">
            <LanguageToggle language={language} onToggle={toggleLanguage} />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-amber-600 via-amber-500 to-slate-500 bg-clip-text text-transparent mb-2">
            {t.title}
          </h1>
          <p className="text-gray-600">{t.subtitle}</p>
        </header>

        {/* Current Prices */}
        <div className="mb-8">
          <PriceDisplay
            prices={prices}
            loading={loading}
            error={error}
            onRetry={() => refetch(true)}
            t={t}
            language={language}
          />
        </div>

        {/* Calculator Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <MetalInput
            type="gold"
            weight={goldWeight}
            purity={goldPurity}
            customPurity={goldCustomPurity}
            purityOptions={GOLD_PURITY_OPTIONS}
            onWeightChange={setGoldWeight}
            onPurityChange={setGoldPurity}
            onCustomPurityChange={setGoldCustomPurity}
            t={t}
            language={language}
          />

          <MetalInput
            type="silver"
            weight={silverWeight}
            purity={silverPurity}
            customPurity={silverCustomPurity}
            purityOptions={SILVER_PURITY_OPTIONS}
            onWeightChange={setSilverWeight}
            onPurityChange={setSilverPurity}
            onCustomPurityChange={setSilverCustomPurity}
            t={t}
            language={language}
          />
        </div>

        {/* Egyptian Pricing Options */}
        <div className="mb-8">
          <EgyptianPricingPanel
            pricingOptions={pricingOptions}
            onPricingChange={handlePricingChange}
            onProductTypeChange={handleProductTypeChange}
            presets={MAKING_CHARGE_PRESETS}
            t={t}
            language={language}
          />
        </div>

        {/* Results */}
        <ResultsDisplay
          results={results}
          prices={prices}
          pricingOptions={pricingOptions}
          t={t}
          language={language}
        />

        {/* Footer */}
        <footer className="mt-12 text-center text-sm text-gray-500">
          <p>
            {language === "ar"
              ? "الأسعار إرشادية وقد تختلف عن أسعار السوق الفعلية. المصنعية والدمغة تختلف حسب البائع ونوع المنتج."
              : "Prices are indicative and may differ from actual market prices. Making charges and hallmark fees vary by seller and product type."}
          </p>
        </footer>
      </div>
    </div>
  );
}
