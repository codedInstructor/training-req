import type { Department } from "./departments";
import type { Locale } from "./i18n";

/** A course in one language, ready to show on screen. */
export type Course = {
  id: number;
  title: string;
  /** Kuwait date, as YYYY-MM-DD. */
  date: string;
  /** 24-hour Kuwait time, such as "09:30". */
  time: string;
  durationHours: number;
  location: string;
  seats: number;
  seatsLeft: number;
};

export type NewRegistration = { courseId: number; employee: string; department: Department };

export type RegistrationResult = "registered" | "duplicate" | "full" | "closed" | "failed";

export type CourseRow = {
  id: number;
  title_en: string;
  title_ar: string;
  starts_at: string;
  duration_hours: number;
  location_en: string;
  location_ar: string;
  seats: number;
  seats_taken: number;
};

export function pickText(row: CourseRow, field: "title" | "location", locale: Locale): string {
  return row[`${field}_${locale}`];
}
