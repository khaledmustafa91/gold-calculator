// Types for the Egyptian Gold & Silver Calculator

/**
 * Metal prices with Egyptian market specifics
 * Prices are in EGP per gram for pure (24K) gold and (999) silver
 */
export interface MetalPrices {
  gold: number; // Price per gram for 24K gold in EGP
  gold21k: number; // Price per gram for 21K gold in EGP (most common in Egypt)
  gold18k: number; // Price per gram for 18K gold in EGP
  silver: number; // Price per gram for 999 silver in EGP
  silver925: number; // Price per gram for 925 sterling silver in EGP
  timestamp: number; // Unix timestamp when prices were fetched
  usdToEgp: number; // Exchange rate used
  source: "goldapi" | "goldpricez" | "metals.live" | "fallback"; // API source
}

/**
 * Egyptian-specific pricing options
 * Based on research: making charges, hallmark fees, and VAT
 */
export interface EgyptianPricingOptions {
  includeMakingCharges: boolean;
  makingChargePerGram: number; // 20-250 EGP per gram depending on product type
  includeHallmarkFee: boolean;
  hallmarkFeePerGram: number; // 8-11 EGP per gram (fixed by Egyptian Stamp Authority)
  includeVAT: boolean; // 14% VAT on making charges only
}

/**
 * Making charge presets for different product types
 */
export interface MakingChargePreset {
  label: string;
  labelAr: string;
  min: number;
  max: number;
  default: number;
}

/**
 * Calculation result with Egyptian market breakdown
 */
export interface CalculationResult {
  // Base values
  goldValue: number; // Pure gold value
  silverValue: number; // Pure silver value

  // Egyptian market costs
  goldMakingCharges: number;
  goldHallmarkFee: number;
  goldVAT: number;
  silverMakingCharges: number;
  silverHallmarkFee: number;
  silverVAT: number;

  // Totals
  goldTotalValue: number; // Gold + making + hallmark + VAT
  silverTotalValue: number; // Silver + making + hallmark + VAT
  totalValue: number; // Grand total

  // Weights
  goldPureWeight: number;
  silverPureWeight: number;
  goldWeight: number;
  silverWeight: number;

  // Gold Pound equivalent (جنيه ذهب)
  // 1 Gold Pound = 8 grams of 21K gold
  goldPoundEquivalent: number;
}

export interface PurityOption {
  label: string;
  labelAr: string;
  value: number; // Percentage (e.g., 99.9 for 999 silver, 100 for 24K gold)
  karat?: number; // For gold: 24, 22, 21, 18, 14
  fineness?: number; // For silver: 999, 925, 900, etc.
}

export type Language = "en" | "ar";

export interface Translations {
  title: string;
  subtitle: string;
  goldSection: string;
  silverSection: string;
  weight: string;
  purity: string;
  customPurity: string;
  grams: string;
  calculate: string;
  results: string;
  goldValue: string;
  silverValue: string;
  totalValue: string;
  currentPrices: string;
  goldPrice: string;
  silverPrice: string;
  perGram: string;
  lastUpdated: string;
  loading: string;
  error: string;
  retry: string;
  pureWeight: string;
  exchangeRate: string;
  egp: string;
  usd: string;
  // Egyptian market specific
  makingCharges: string;
  hallmarkFee: string;
  vat: string;
  includeMakingCharges: string;
  includeHallmarkFee: string;
  includeVAT: string;
  makingChargePerGram: string;
  productType: string;
  barsIngots: string;
  basicJewelry: string;
  complexDesigns: string;
  designerBrands: string;
  custom: string;
  goldPound: string;
  goldPoundEquivalent: string;
  breakdown: string;
  baseMetalValue: string;
  egyptianMarketCosts: string;
  priceSource: string;
  karat21: string;
  karat18: string;
  karat24: string;
  sterling925: string;
}
