// Types for the Gold & Silver Calculator

export interface MetalPrices {
  gold: number; // Price per gram in EGP
  silver: number; // Price per gram in EGP
  timestamp: number; // Unix timestamp when prices were fetched
  usdToEgp: number; // Exchange rate used
}

export interface CalculationResult {
  goldValue: number;
  silverValue: number;
  totalValue: number;
  goldPureWeight: number;
  silverPureWeight: number;
}

export interface PurityOption {
  label: string;
  labelAr: string;
  value: number; // Percentage (e.g., 99.9 for 999 silver, 100 for 24K gold)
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
}
