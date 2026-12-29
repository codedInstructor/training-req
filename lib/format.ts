import type { Locale } from "./i18n";
import type { Price } from "./money";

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

/** Turns a 24-hour time such as "14:38" into "2:38 pm". */
export function formatTime(time: string, locale: Locale): string {
  return new Intl.DateTimeFormat(intlLocales[locale], {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "UTC",
  }).format(new Date(`1970-01-01T${time}:00Z`));
}

function formatMoney({ amount, currency }: Price, locale: Locale, hideEmptyDecimals: boolean) {
  return new Intl.NumberFormat(intlLocales[locale], {
    style: "currency",
    currency,
    currencyDisplay: locale === "ar" ? "name" : "code",
    trailingZeroDisplay: hideEmptyDecimals ? "stripIfInteger" : "auto",
  }).format(amount);
}

/** A price as the employee entered it, such as "KWD 420". */
export function formatPrice(price: Price, locale: Locale): string {
  return formatMoney(price, locale, true);
}

/** A converted price, always with full decimals, such as "USD 1,349.48". */
export function formatConvertedPrice(price: Price, locale: Locale): string {
  return formatMoney(price, locale, false);
}

/** A length of time, such as "2.5 hours". */
export function formatHours(hours: number, locale: Locale): string {
  return new Intl.NumberFormat(intlLocales[locale], {
    style: "unit",
    unit: "hour",
    unitDisplay: "long",
  }).format(hours);
}
