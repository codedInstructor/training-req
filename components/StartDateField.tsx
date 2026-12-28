"use client";

import { useSyncExternalStore } from "react";
import { isTodayOrLater, todayIso } from "@/lib/dates";
import type { Dictionary } from "@/lib/dictionaries/en";
import type { Locale } from "@/lib/i18n";
import { DayDetailsCard } from "./DayDetailsCard";
import { FormField } from "./FormField";

const neverChanges = () => () => {};

type Props = {
  label: string;
  value: string;
  error?: string;
  locale: Locale;
  detailsLabels: Dictionary["dayDetails"];
  onChange: (value: string) => void;
};

export function StartDateField({ label, value, error, locale, detailsLabels, onChange }: Props) {
  // The page is built ahead of time, so only the browser knows today's date.
  const today = useSyncExternalStore(neverChanges, todayIso, () => undefined);

  const isValid = isTodayOrLater(value);

  return (
    <div className="grid gap-3">
      <FormField label={label} error={isValid ? undefined : error}>
        {(control) => (
          <input
            {...control}
            name="startsOn"
            type="date"
            min={today}
            value={value}
            onChange={(event) => onChange(event.target.value)}
          />
        )}
      </FormField>
      {isValid && (
        <DayDetailsCard key={value} date={value} locale={locale} labels={detailsLabels} />
      )}
    </div>
  );
}
