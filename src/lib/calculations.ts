import { CalculationResult } from "./types";

/**
 * Calculate the value of gold and silver based on weight, purity, and current prices
 *
 * FORMULAS:
 *
 * 1. Pure Metal Weight Calculation:
 *    pureWeight = totalWeight × (purity / 100)
 *
 *    For gold karats: purity% = (karat / 24) × 100
 *    Example: 21K gold = (21/24) × 100 = 87.5%
 *
 *    For silver fineness: purity% = fineness / 10
 *    Example: 925 sterling = 925 / 10 = 92.5%
 *
 * 2. Metal Value Calculation:
 *    value = pureWeight × pricePerGram
 *
 * 3. Total Value:
 *    totalValue = goldValue + silverValue
 *
 * @param goldWeight - Weight of gold in grams
 * @param goldPurity - Gold purity as percentage (e.g., 87.5 for 21K)
 * @param silverWeight - Weight of silver in grams
 * @param silverPurity - Silver purity as percentage (e.g., 92.5 for 925)
 * @param goldPricePerGram - Current gold price per gram in EGP
 * @param silverPricePerGram - Current silver price per gram in EGP
 * @returns CalculationResult with all values
 */
export function calculateMetalValues(
  goldWeight: number,
  goldPurity: number,
  silverWeight: number,
  silverPurity: number,
  goldPricePerGram: number,
  silverPricePerGram: number
): CalculationResult {
  // Calculate pure metal weights
  // Formula: pureWeight = totalWeight × (purity / 100)
  const goldPureWeight = goldWeight * (goldPurity / 100);
  const silverPureWeight = silverWeight * (silverPurity / 100);

  // Calculate values
  // Formula: value = pureWeight × pricePerGram
  const goldValue = goldPureWeight * goldPricePerGram;
  const silverValue = silverPureWeight * silverPricePerGram;

  // Total value
  const totalValue = goldValue + silverValue;

  return {
    goldValue,
    silverValue,
    totalValue,
    goldPureWeight,
    silverPureWeight,
  };
}

/**
 * Convert karat to purity percentage
 * Formula: purity% = (karat / 24) × 100
 *
 * @param karat - Gold karat (e.g., 24, 21, 18)
 * @returns Purity percentage
 */
export function karatToPercentage(karat: number): number {
  return (karat / 24) * 100;
}

/**
 * Convert millesimal fineness to percentage
 * Formula: purity% = fineness / 10
 *
 * @param fineness - Silver fineness (e.g., 999, 925, 900)
 * @returns Purity percentage
 */
export function finenessToPercentage(fineness: number): number {
  return fineness / 10;
}

/**
 * Format number as Egyptian Pounds currency
 *
 * @param value - Number to format
 * @param locale - Locale for formatting ('en' or 'ar')
 * @returns Formatted currency string
 */
export function formatEGP(value: number, locale: "en" | "ar" = "en"): string {
  return new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-EG", {
    style: "currency",
    currency: "EGP",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

/**
 * Format weight in grams
 *
 * @param weight - Weight in grams
 * @param locale - Locale for formatting
 * @returns Formatted weight string
 */
export function formatWeight(weight: number, locale: "en" | "ar" = "en"): string {
  return new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-EG", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 3,
  }).format(weight);
}
