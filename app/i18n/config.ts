import en from "./messages/en.json";
import ur from "./messages/ur.json";
import hi from "./messages/hi.json";
import ar from "./messages/ar.json";
import fa from "./messages/fa.json";

export const languages = [
  { code: "en", name: "English" },
  { code: "ur", name: "اردو" },
  { code: "hi", name: "हिन्दी" },
  { code: "ar", name: "العربية" },
  { code: "fa", name: "فارسی" },
] as const;
export type Locale = (typeof languages)[number]["code"];
export type Messages = typeof en;
export const dictionaries: Record<Locale, Messages> = { en, ur, hi, ar, fa };
export const LOCALE_COOKIE = "calendar-language";
export function isLocale(value: unknown): value is Locale {
  return languages.some((language) => language.code === value);
}
export function direction(locale: Locale) {
  return locale === "en" || locale === "hi" ? "ltr" : "rtl";
}
// Explicit calendars keep Persian Gregorian headings from using the Solar Hijri calendar.
export const intlLocales: Record<Locale, string> = {
  en: "en-GB-u-ca-gregory",
  ur: "ur-PK-u-ca-gregory-nu-arabext",
  hi: "hi-IN-u-ca-gregory-nu-deva",
  ar: "ar-u-ca-gregory-nu-arab",
  fa: "fa-IR-u-ca-gregory-nu-arabext",
};
