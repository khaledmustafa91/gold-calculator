"use client";

import { PurityOption, Translations, Language } from "@/lib/types";

interface MetalInputProps {
  type: "gold" | "silver";
  weight: string;
  purity: number;
  customPurity: string;
  purityOptions: PurityOption[];
  onWeightChange: (value: string) => void;
  onPurityChange: (value: number) => void;
  onCustomPurityChange: (value: string) => void;
  t: Translations;
  language: Language;
}

export function MetalInput({
  type,
  weight,
  purity,
  customPurity,
  purityOptions,
  onWeightChange,
  onPurityChange,
  onCustomPurityChange,
  t,
  language,
}: MetalInputProps) {
  const isGold = type === "gold";
  const isCustom = purity === -1;

  const bgGradient = isGold
    ? "from-amber-50 to-amber-100/50"
    : "from-slate-50 to-slate-100/50";

  const borderColor = isGold ? "border-amber-200" : "border-slate-200";

  const accentColor = isGold ? "amber" : "slate";

  const icon = isGold ? "🥇" : "🥈";

  return (
    <div
      className={`bg-gradient-to-br ${bgGradient} rounded-2xl p-6 shadow-lg border ${borderColor}`}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <span className="text-3xl">{icon}</span>
        <h2 className={`text-xl font-bold text-${accentColor}-800`}>
          {isGold ? t.goldSection : t.silverSection}
        </h2>
      </div>

      {/* Weight Input */}
      <div className="mb-5">
        <label
          htmlFor={`${type}-weight`}
          className={`block text-sm font-medium text-${accentColor}-700 mb-2`}
        >
          {t.weight} ({t.grams})
        </label>
        <div className="relative">
          <input
            type="number"
            id={`${type}-weight`}
            value={weight}
            onChange={(e) => onWeightChange(e.target.value)}
            min="0"
            step="0.01"
            placeholder="0.00"
            className={`w-full px-4 py-3 rounded-xl border-2 ${borderColor} bg-white/80 focus:outline-none focus:ring-2 focus:ring-${accentColor}-400 focus:border-transparent transition-all text-lg`}
          />
          <span
            className={`absolute ${
              language === "ar" ? "left-4" : "right-4"
            } top-1/2 -translate-y-1/2 text-${accentColor}-400 text-sm`}
          >
            {t.grams}
          </span>
        </div>
      </div>

      {/* Purity Select */}
      <div className="mb-5">
        <label
          htmlFor={`${type}-purity`}
          className={`block text-sm font-medium text-${accentColor}-700 mb-2`}
        >
          {t.purity}
        </label>
        <select
          id={`${type}-purity`}
          value={purity}
          onChange={(e) => onPurityChange(parseFloat(e.target.value))}
          className={`w-full px-4 py-3 rounded-xl border-2 ${borderColor} bg-white/80 focus:outline-none focus:ring-2 focus:ring-${accentColor}-400 focus:border-transparent transition-all text-lg appearance-none cursor-pointer`}
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236b7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: language === "ar" ? "left 1rem center" : "right 1rem center",
            backgroundSize: "1.5rem",
          }}
        >
          {purityOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {language === "ar" ? option.labelAr : option.label}
            </option>
          ))}
        </select>
      </div>

      {/* Custom Purity Input */}
      {isCustom && (
        <div className="animate-fadeIn">
          <label
            htmlFor={`${type}-custom-purity`}
            className={`block text-sm font-medium text-${accentColor}-700 mb-2`}
          >
            {t.customPurity}
          </label>
          <div className="relative">
            <input
              type="number"
              id={`${type}-custom-purity`}
              value={customPurity}
              onChange={(e) => onCustomPurityChange(e.target.value)}
              min="0"
              max="100"
              step="0.1"
              placeholder="0.0"
              className={`w-full px-4 py-3 rounded-xl border-2 ${borderColor} bg-white/80 focus:outline-none focus:ring-2 focus:ring-${accentColor}-400 focus:border-transparent transition-all text-lg`}
            />
            <span
              className={`absolute ${
                language === "ar" ? "left-4" : "right-4"
              } top-1/2 -translate-y-1/2 text-${accentColor}-400 text-sm`}
            >
              %
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
