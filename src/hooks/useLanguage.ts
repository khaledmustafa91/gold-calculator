"use client";

import { useState, useEffect, useCallback } from "react";
import { Language, Translations } from "@/lib/types";
import { TRANSLATIONS } from "@/lib/constants";

interface UseLanguageResult {
  language: Language;
  t: Translations;
  toggleLanguage: () => void;
  isRTL: boolean;
}

const LANGUAGE_STORAGE_KEY = "gold_calculator_language";

/**
 * Custom hook for managing language state and translations
 */
export function useLanguage(): UseLanguageResult {
  const [language, setLanguage] = useState<Language>("en");

  // Load saved language preference
  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY) as Language;
      if (saved && (saved === "en" || saved === "ar")) {
        setLanguage(saved);
      }
    }
  }, []);

  // Update document direction when language changes
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
      document.documentElement.lang = language;
    }
  }, [language]);

  const toggleLanguage = useCallback(() => {
    setLanguage((prev) => {
      const newLang = prev === "en" ? "ar" : "en";
      if (typeof window !== "undefined") {
        localStorage.setItem(LANGUAGE_STORAGE_KEY, newLang);
      }
      return newLang;
    });
  }, []);

  return {
    language,
    t: TRANSLATIONS[language],
    toggleLanguage,
    isRTL: language === "ar",
  };
}
