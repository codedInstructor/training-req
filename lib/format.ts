import type { Locale } from "./i18n";

// Both languages use Western digits and the Gregorian calendar.
const intlLocales: Record<Locale, string> = {
  en: "en-GB",
  ar: "ar-KW-u-nu-latn-ca-gregory",
};

export function formatDate(isoDate: string, locale: Locale): string {
  return new Intl.DateTimeFormat(intlLocales[locale], {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(isoDate));
}

export function formatCost(amountKwd: number, locale: Locale): string {
  return new Intl.NumberFormat(intlLocales[locale], {
    style: "currency",
    currency: "KWD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amountKwd);
}
