import { CalculationResult, EgyptianPricingOptions, MetalPrices } from "./types";
import { EGYPTIAN_MARKET } from "./constants";

/**
 * EGYPTIAN GOLD & SILVER CALCULATION FORMULAS
 *
 * The Egyptian gold market has unique pricing components beyond the base metal value:
 *
 * 1. Base Metal Price Calculation:
 *    For gold: Uses the appropriate karat price (21K is most common in Egypt)
 *    metalValue = weight × pricePerGram (for the specific karat)
 *
 * 2. Making Charges (المصنعية):
 *    Applied per gram on the TOTAL weight (not pure weight)
 *    Varies by product type:
 *    - Bars/Ingots: 20-60 EGP/gram
 *    - Basic Jewelry: 50-70 EGP/gram
 *    - Complex Designs: 80-120 EGP/gram
 *    - Designer Brands: 150-250+ EGP/gram
 *    makingCharges = weight × makingChargePerGram
 *
 * 3. Hallmark Fee (الدمغة):
 *    Fixed by Egyptian Stamp Authority: 8-11 EGP per gram
 *    Applied per gram on TOTAL weight
 *    hallmarkFee = weight × hallmarkFeePerGram
 *
 * 4. VAT (ضريبة القيمة المضافة):
 *    14% VAT applied ONLY on making charges (not on metal value)
 *    vat = makingCharges × 0.14
 *
 * 5. Total Jewelry Price:
 *    totalPrice = metalValue + makingCharges + hallmarkFee + vat
 *
 * 6. Gold Pound (الجنيه الذهب):
 *    Popular investment unit = 8 grams of 21K gold
 *    goldPoundValue = 8 × price21kPerGram + makingCharges (~250-300 EGP)
 */

/**
 * Calculate the value of gold and silver with Egyptian market pricing
 *
 * @param goldWeight - Weight of gold in grams
 * @param goldPurity - Gold purity as percentage (e.g., 87.5 for 21K)
 * @param silverWeight - Weight of silver in grams
 * @param silverPurity - Silver purity as percentage (e.g., 92.5 for 925)
 * @param prices - Current metal prices from API
 * @param pricingOptions - Egyptian market pricing options
 * @returns CalculationResult with full breakdown
 */
export function calculateMetalValues(
  goldWeight: number,
  goldPurity: number,
  silverWeight: number,
  silverPurity: number,
  prices: MetalPrices,
  pricingOptions: EgyptianPricingOptions
): CalculationResult {
  // Get the appropriate gold price based on purity
  // For standard karats, use the pre-calculated prices from the API
  let goldPricePerGram = prices.gold; // Default to 24K

  if (goldPurity === 87.5 || goldPurity === 87.5) {
    goldPricePerGram = prices.gold21k; // 21K
  } else if (goldPurity === 75) {
    goldPricePerGram = prices.gold18k; // 18K
  } else if (goldPurity < 99.9) {
    // For other purities, calculate from 24K price
    goldPricePerGram = prices.gold * (goldPurity / 100);
  }

  // Get the appropriate silver price
  let silverPricePerGram = prices.silver; // Default to 999

  if (silverPurity === 92.5) {
    silverPricePerGram = prices.silver925;
  } else if (silverPurity < 99.9) {
    silverPricePerGram = prices.silver * (silverPurity / 100);
  }

  // Calculate pure metal weights (for informational purposes)
  const goldPureWeight = goldWeight * (goldPurity / 100);
  const silverPureWeight = silverWeight * (silverPurity / 100);

  // Calculate base metal values
  // For Egyptian market, we use the karat-specific price directly on total weight
  const goldValue = goldWeight * goldPricePerGram;
  const silverValue = silverWeight * silverPricePerGram;

  // Calculate Egyptian market costs
  let goldMakingCharges = 0;
  let goldHallmarkFee = 0;
  let goldVAT = 0;
  let silverMakingCharges = 0;
  let silverHallmarkFee = 0;
  let silverVAT = 0;

  if (goldWeight > 0) {
    // Making charges on total weight
    if (pricingOptions.includeMakingCharges) {
      goldMakingCharges = goldWeight * pricingOptions.makingChargePerGram;
    }

    // Hallmark fee on total weight
    if (pricingOptions.includeHallmarkFee) {
      goldHallmarkFee = goldWeight * pricingOptions.hallmarkFeePerGram;
    }

    // VAT only on making charges (14%)
    if (pricingOptions.includeVAT && pricingOptions.includeMakingCharges) {
      goldVAT = goldMakingCharges * EGYPTIAN_MARKET.VAT_RATE;
    }
  }

  if (silverWeight > 0) {
    // Silver making charges (typically lower than gold)
    if (pricingOptions.includeMakingCharges) {
      // Silver making charges are typically lower
      silverMakingCharges =
        silverWeight *
        Math.min(
          pricingOptions.makingChargePerGram,
          EGYPTIAN_MARKET.SILVER_MAKING_CHARGE_DEFAULT
        );
    }

    // Hallmark fee for silver
    if (pricingOptions.includeHallmarkFee) {
      silverHallmarkFee = silverWeight * pricingOptions.hallmarkFeePerGram;
    }

    // VAT on silver making charges
    if (pricingOptions.includeVAT && pricingOptions.includeMakingCharges) {
      silverVAT = silverMakingCharges * EGYPTIAN_MARKET.VAT_RATE;
    }
  }

  // Calculate totals
  const goldTotalValue = goldValue + goldMakingCharges + goldHallmarkFee + goldVAT;
  const silverTotalValue =
    silverValue + silverMakingCharges + silverHallmarkFee + silverVAT;
  const totalValue = goldTotalValue + silverTotalValue;

  // Calculate Gold Pound equivalent
  // Gold Pound = 8 grams of 21K gold
  // We calculate how many gold pounds the gold weight is equivalent to
  const goldPoundEquivalent =
    goldPurity === 87.5
      ? goldWeight / EGYPTIAN_MARKET.GOLD_POUND_WEIGHT
      : (goldWeight * (goldPurity / 87.5)) / EGYPTIAN_MARKET.GOLD_POUND_WEIGHT;

  return {
    goldValue,
    silverValue,
    goldMakingCharges,
    goldHallmarkFee,
    goldVAT,
    silverMakingCharges,
    silverHallmarkFee,
    silverVAT,
    goldTotalValue,
    silverTotalValue,
    totalValue,
    goldPureWeight,
    silverPureWeight,
    goldWeight,
    silverWeight,
    goldPoundEquivalent,
  };
}

/**
 * Calculate Gold Pound price
 * Gold Pound = 8 grams of 21K gold + making charges
 *
 * @param prices - Current metal prices
 * @param includeMakingCharges - Whether to include making charges
 * @returns Gold Pound price in EGP
 */
export function calculateGoldPoundPrice(
  prices: MetalPrices,
  includeMakingCharges = true
): number {
  const basePrice = EGYPTIAN_MARKET.GOLD_POUND_WEIGHT * prices.gold21k;
  const makingCharges = includeMakingCharges
    ? EGYPTIAN_MARKET.GOLD_POUND_MAKING_CHARGE
    : 0;
  return basePrice + makingCharges;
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
export function formatWeight(
  weight: number,
  locale: "en" | "ar" = "en"
): string {
  return new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-EG", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 3,
  }).format(weight);
}

/**
 * Get default Egyptian pricing options
 */
export function getDefaultPricingOptions(): EgyptianPricingOptions {
  return {
    includeMakingCharges: false,
    makingChargePerGram: 60, // Default to basic jewelry
    includeHallmarkFee: false,
    hallmarkFeePerGram: EGYPTIAN_MARKET.HALLMARK_FEE_DEFAULT,
    includeVAT: false,
  };
}
