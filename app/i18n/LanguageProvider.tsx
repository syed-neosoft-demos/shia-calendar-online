"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { direction, isLocale, LOCALE_COOKIE, type Locale } from "./config";
import { createLanguage } from "./format";

type LanguageContextValue = ReturnType<typeof createLanguage> & {
  setLocale: (locale: Locale) => void;
  initialDate: string;
};
const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children, initialLocale, initialDate }: {
  children: ReactNode;
  initialLocale: Locale;
  initialDate: string;
}) {
  const [locale, updateLocale] = useState(initialLocale);
  function setLocale(next: Locale) {
    if (!isLocale(next)) return;
    document.cookie = `${LOCALE_COOKIE}=${next}; Path=/; Max-Age=31536000; SameSite=Lax`;
    document.documentElement.lang = next;
    document.documentElement.dir = direction(next);
    updateLocale(next);
  }
  return <LanguageContext.Provider value={{ ...createLanguage(locale), setLocale, initialDate }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage requires LanguageProvider");
  return context;
}
