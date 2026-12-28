"use client";

import { useCallback } from "react";
import type { Dictionary } from "@/lib/dictionaries/en";
import { formatTime } from "@/lib/format";
import type { Locale } from "@/lib/i18n";
import { fetchDayDetails } from "@/lib/prayerTimes";
import { useRemoteData } from "@/lib/useRemoteData";
import { DayDetail } from "./DayDetail";
import { InfoCard } from "./InfoCard";

type Props = { date: string; locale: Locale; labels: Dictionary["dayDetails"] };

/** Hijri date and prayer times for one date. Give it `key={date}` so each date starts fresh. */
export function DayDetailsCard({ date, locale, labels }: Props) {
  const load = useCallback((signal: AbortSignal) => fetchDayDetails(date, signal), [date]);
  const { data, failed, retry } = useRemoteData(load);

  return (
    <InfoCard failed={failed} labels={labels} onRetry={retry}>
      {data && (
        <>
          <dl className="grid grid-cols-2 gap-4 sm:grid-cols-[2fr_1fr_1fr]">
            <DayDetail label={labels.hijri} className="col-span-2 sm:col-span-1">
              {data.hijri.day} {data.hijri.month[locale]} {data.hijri.year} {labels.hijriEra}
            </DayDetail>
            <DayDetail label={labels.dhuhr}>{formatTime(data.dhuhr, locale)}</DayDetail>
            <DayDetail label={labels.asr}>{formatTime(data.asr, locale)}</DayDetail>
          </dl>
          <p className="mt-3 text-sm text-muted">{labels.location}</p>
        </>
      )}
    </InfoCard>
  );
}
