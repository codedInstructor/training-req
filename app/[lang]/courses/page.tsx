import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CourseList } from "@/components/CourseList";
import { PageHeading } from "@/components/PageHeading";
import { getDictionary, hasLocale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/courses">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return { title: getDictionary(lang).courses.title };
}

export default async function CoursesPage({ params }: PageProps<"/[lang]/courses">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { courses, registration, departments, loadError } = getDictionary(lang);

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <PageHeading title={courses.title} intro={courses.intro} />
      <Suspense
        fallback={
          <p role="status" className="mt-8 text-muted">
            {courses.loading}
          </p>
        }
      >
        <CourseList
          locale={lang}
          labels={{ courses, registration, departments }}
          errorLabels={{ message: courses.loadError, retry: loadError.retry }}
        />
      </Suspense>
    </main>
  );
}
