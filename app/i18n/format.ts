import { dictionaries, direction, intlLocales, type Locale } from "./config";
import type { CalendarEvent, HijriDate } from "../utils/types";
import { HIJRI_MONTHS, getHijriMonthSlug } from "../utils/date";

export function createLanguage(locale: Locale) {
  const messages = dictionaries[locale];
  const numberFormatter = new Intl.NumberFormat(intlLocales[locale], { useGrouping: false });
  const number = (value: number) => numberFormatter.format(value);
  return {
    locale,
    messages,
    dir: direction(locale),
    number,
    text: (key: keyof typeof messages.ui, values: Record<string, string | number> = {}) =>
      Object.entries(values).reduce((result, [name, value]) => result.replaceAll(`{${name}}`, String(value)), messages.ui[key]),
    date: (value: Date, options: Intl.DateTimeFormatOptions) =>
      new Intl.DateTimeFormat(intlLocales[locale], options).format(value),
    event: (value: CalendarEvent): CalendarEvent => ({
      ...value,
      ...(messages.events[value.id as keyof typeof messages.events] ?? dictionaries.en.events[value.id as keyof typeof messages.events]),
    }),
    hijriMonth: (value: HijriDate) => `${messages.hijriMonths[value.month - 1]} ${number(value.year)} ${messages.ui.hijriEra}`,
    eventDate: (key: string) => {
      const separator = key.indexOf("-");
      const month = HIJRI_MONTHS.findIndex((name) => getHijriMonthSlug(name) === key.slice(separator + 1));
      return month < 0 ? key : `${number(Number(key.slice(0, separator)))} ${messages.hijriMonths[month]}`;
    },
  };
}

