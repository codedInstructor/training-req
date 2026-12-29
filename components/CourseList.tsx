import type { Dictionary } from "@/lib/dictionaries/en";
import { getUpcomingCourses } from "@/lib/courseData";
import type { Locale } from "@/lib/i18n";
import { CourseCard, type CourseLabels } from "./CourseCard";
import { LoadError } from "./LoadError";

type Props = { locale: Locale; labels: CourseLabels; errorLabels: Dictionary["loadError"] };

/** Loads the courses from the database and shows one card for each. */
export async function CourseList({ locale, labels, errorLabels }: Props) {
  const courses = await getUpcomingCourses(locale);

  if (!courses) return <LoadError labels={errorLabels} />;
  if (courses.length === 0) {
    return (
      <p className="mt-8 rounded-lg border border-line bg-surface p-8 text-center text-muted">
        {labels.courses.empty}
      </p>
    );
  }
  return (
    <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} locale={locale} labels={labels} />
      ))}
    </ul>
  );
}
