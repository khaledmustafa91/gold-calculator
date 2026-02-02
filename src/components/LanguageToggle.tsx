"use client";

import { Language } from "@/lib/types";

interface LanguageToggleProps {
  language: Language;
  onToggle: () => void;
}

export function LanguageToggle({ language, onToggle }: LanguageToggleProps) {
  return (
    <button
      onClick={onToggle}
      className="flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm hover:bg-white transition-colors border border-gray-200"
      aria-label={language === "en" ? "Switch to Arabic" : "التبديل إلى الإنجليزية"}
    >
      <span className="text-lg">{language === "en" ? "🇪🇬" : "🇬🇧"}</span>
      <span className="font-medium text-gray-700">
        {language === "en" ? "العربية" : "English"}
      </span>
    </button>
  );
}
