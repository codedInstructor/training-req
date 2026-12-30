import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { EmployeeOnly } from "@/components/EmployeeOnly";
import { PageHeading } from "@/components/PageHeading";
import { RequestForm } from "@/components/RequestForm";
import { getDictionary, hasLocale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/requests/new">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return { title: getDictionary(lang).form.title };
}

export default async function NewRequestPage({ params }: PageProps<"/[lang]/requests/new">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-8 sm:px-6 sm:py-12">
      <PageHeading title={dict.form.title} intro={dict.form.intro} />
      <Suspense
        fallback={
          <p role="status" className="mt-8 text-muted">
            {dict.form.loading}
          </p>
        }
      >
        <EmployeeOnly homeHref={`/${lang}`}>
          <RequestForm
            locale={lang}
            homeHref={`/${lang}`}
            labels={dict.form}
            currencyNames={dict.currencies}
            dayDetailsLabels={dict.dayDetails}
            conversionLabels={dict.conversion}
            successLabels={dict.success}
          />
        </EmployeeOnly>
      </Suspense>
    </main>
  );
}
