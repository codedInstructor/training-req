"use client";

import type { Dictionary } from "@/lib/dictionaries/en";
import type { Locale } from "@/lib/i18n";
import { currencies, isCurrency, parseAmount, type Currency } from "@/lib/money";
import { ConvertedPriceCard } from "./ConvertedPriceCard";
import { FormField } from "./FormField";

type Props = {
  label: string;
  currencyLabel: string;
  errorMessage: string;
  amount: string;
  currency: Currency;
  locale: Locale;
  currencyNames: Dictionary["currencies"];
  conversionLabels: Dictionary["conversion"];
  onAmountChange: (amount: string) => void;
  onCurrencyChange: (currency: Currency) => void;
};

export function PriceField({
  label,
  currencyLabel,
  errorMessage,
  amount,
  currency,
  locale,
  currencyNames,
  conversionLabels,
  onAmountChange,
  onCurrencyChange,
}: Props) {
  const isEmpty = amount.trim() === "";
  const parsed = parseAmount(amount, currency);

  return (
    <div className="grid gap-3">
      <FormField label={label} error={!isEmpty && parsed === null ? errorMessage : undefined}>
        {(control) => (
          <div className="flex gap-2">
            <input
              {...control}
              name="price"
              type="text"
              inputMode="decimal"
              autoComplete="off"
              maxLength={12}
              dir="ltr"
              value={amount}
              onChange={(event) => onAmountChange(event.target.value)}
              className={`${control.className} min-w-0 rtl:text-right sm:max-w-40`}
            />
            <select
              name="currency"
              aria-label={currencyLabel}
              value={currency}
              onChange={(event) => {
                if (isCurrency(event.target.value)) onCurrencyChange(event.target.value);
              }}
              className="min-h-11 shrink-0 rounded-md border border-control bg-surface px-3"
            >
              {currencies.map((option) => (
                <option key={option} value={option}>
                  {currencyNames[option]}
                </option>
              ))}
            </select>
          </div>
        )}
      </FormField>
      {parsed !== null && (
        <ConvertedPriceCard
          price={{ amount: parsed, currency }}
          locale={locale}
          labels={conversionLabels}
        />
      )}
    </div>
  );
}
