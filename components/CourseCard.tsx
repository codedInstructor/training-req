import type { Course } from "@/lib/courses";
import type { Dictionary } from "@/lib/dictionaries/en";
import { formatDate, formatHours, formatTime } from "@/lib/format";
import type { Locale } from "@/lib/i18n";
import { CourseDetail } from "./CourseDetail";
import { RegisterButton } from "./RegisterButton";

export type CourseLabels = Pick<Dictionary, "courses" | "registration" | "departments">;

type Props = { course: Course; locale: Locale; labels: CourseLabels };

export function CourseCard({ course, locale, labels }: Props) {
  const { fields, seatsLeft } = labels.courses;

  return (
    <li className="flex flex-col gap-5 rounded-lg border border-line bg-surface p-4 sm:p-5">
      <h2 className="text-lg font-semibold text-balance">{course.title}</h2>
      <dl className="grid grid-cols-2 gap-4">
        <CourseDetail label={fields.date}>{formatDate(course.date, locale)}</CourseDetail>
        <CourseDetail label={fields.time}>{formatTime(course.time, locale)}</CourseDetail>
        <CourseDetail label={fields.duration}>
          {formatHours(course.durationHours, locale)}
        </CourseDetail>
        <CourseDetail label={fields.location}>{course.location}</CourseDetail>
        <CourseDetail label={fields.seats} className="col-span-2">
          {seatsLeft
            .replace("{left}", String(course.seatsLeft))
            .replace("{total}", String(course.seats))}
        </CourseDetail>
      </dl>
      <div className="mt-auto">
        <RegisterButton
          course={course}
          labels={labels.registration}
          departmentLabels={labels.departments}
        />
      </div>
    </li>
  );
}
