export const currencies = ["KWD", "USD"] as const;

export type Currency = (typeof currencies)[number];
export type Price = { amount: number; currency: Currency };

const decimalPlaces: Record<Currency, number> = { KWD: 3, USD: 2 };

export function isCurrency(value: unknown): value is Currency {
  return currencies.some((currency) => currency === value);
}

export function isPrice(value: unknown): value is Price {
  if (typeof value !== "object" || value === null) return false;
  const { amount, currency } = value as Record<string, unknown>;
  return typeof amount === "number" && Number.isFinite(amount) && amount >= 0 && isCurrency(currency);
}

/** Reads a typed amount such as "120", "1,250.50" or "١٢٠٫٥". Returns null if it is not a valid price. */
export function parseAmount(text: string, currency: Currency): number | null {
  const normalized = text
    .trim()
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
    .replace(/٫/g, ".")
    .replace(/٬/g, ",");

  const match = /^(\d+|\d{1,3}(?:,\d{3})+)(?:\.(\d*))?$/.exec(normalized);
  if (!match || (match[2] ?? "").length > decimalPlaces[currency]) return null;
  return Number(normalized.replace(/,/g, ""));
}

export function convert({ amount, currency }: Price, kwdPerUsd: number): Price {
  return currency === "USD"
    ? { amount: amount * kwdPerUsd, currency: "KWD" }
    : { amount: amount / kwdPerUsd, currency: "USD" };
}

/** Rounds to the decimal places the currency uses: 3 for KWD, 2 for USD. */
export function roundPrice({ amount, currency }: Price): Price {
  return { amount: Number(amount.toFixed(decimalPlaces[currency])), currency };
}
