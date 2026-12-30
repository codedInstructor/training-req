import "server-only";
import {
  pickText,
  type Course,
  type CourseRow,
  type RegistrationResult,
} from "./courses";
import { kuwaitDate, kuwaitTime } from "./dates";
import type { Locale } from "./i18n";
import { getSupabase } from "./supabase";

const timeoutMs = 10_000;

/** Courses that have not started, soonest first. Returns null if the database does not answer. */
export async function getUpcomingCourses(locale: Locale): Promise<Course[] | null> {
  const supabase = await getSupabase();
  const { data, error } = await supabase
    .from("courses")
    .select(
      "id, title_en, title_ar, starts_at, duration_hours, location_en, location_ar, seats, seats_taken",
    )
    .gt("starts_at", new Date().toISOString())
    .order("starts_at")
    .abortSignal(AbortSignal.timeout(timeoutMs))
    .overrideTypes<CourseRow[], { merge: false }>();

  if (error) {
    console.error("Could not load courses:", error.message);
    return null;
  }
  return data.map((row) => ({
    id: row.id,
    title: pickText(row, "title", locale),
    date: kuwaitDate(row.starts_at),
    time: kuwaitTime(row.starts_at),
    durationHours: row.duration_hours,
    location: pickText(row, "location", locale),
    seats: row.seats,
    seatsLeft: row.seats - row.seats_taken,
  }));
}

/** Registers the signed-in user. The database adds their name and department, and counts the seats, so a course cannot be overbooked. */
export async function insertRegistration(courseId: number): Promise<RegistrationResult> {
  const supabase = await getSupabase();
  const { error } = await supabase
    .from("course_registrations")
    .insert({ course_id: courseId })
    .abortSignal(AbortSignal.timeout(timeoutMs));

  if (!error) return "registered";
  if (error.code === "23505") return "duplicate";
  if (error.message === "course_full") return "full";
  if (error.message === "course_closed") return "closed";
  console.error("Could not save the registration:", error.message);
  return "failed";
}
