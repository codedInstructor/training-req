import type { Locale } from "./i18n";

export type DayDetails = {
  hijri: { day: string; month: Record<Locale, string>; year: string };
  /** 24-hour times in Kuwait, such as "14:38". */
  dhuhr: string;
  asr: string;
};

type ApiResponse = {
  data: {
    timings: { Dhuhr: string; Asr: string };
    date: {
      hijri: { day: string; month: { en: string; ar: string }; year: string };
      gregorian: { date: string };
    };
  };
};

function readTime(value: string): string {
  const time = /^\d{2}:\d{2}/.exec(value)?.[0];
  if (!time) throw new Error("Unexpected prayer time format");
  return time;
}

/** Gets the Hijri date and prayer times in Kuwait for a YYYY-MM-DD date. */
export async function fetchDayDetails(isoDate: string, signal: AbortSignal): Promise<DayDetails> {
  const apiDate = isoDate.split("-").reverse().join("-");
  const response = await fetch(
    `https://api.aladhan.com/v1/timingsByCity/${apiDate}?city=Kuwait&country=Kuwait&method=9`,
    { signal },
  );
  if (!response.ok) throw new Error(`Prayer times request failed: ${response.status}`);

  const { data }: ApiResponse = await response.json();
  const { hijri, gregorian } = data.date;

  // The API answers with today's times when it cannot read a date.
  if (gregorian.date !== apiDate) throw new Error("Prayer times are for a different date");

  return {
    hijri: {
      day: String(Number(hijri.day)),
      month: { en: hijri.month.en, ar: hijri.month.ar },
      year: hijri.year,
    },
    dhuhr: readTime(data.timings.Dhuhr),
    asr: readTime(data.timings.Asr),
  };
}
