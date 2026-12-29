import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ButtonLink } from "@/components/ButtonLink";
import { PageHeading } from "@/components/PageHeading";
import { SubmittedRequestsBoard } from "@/components/SubmittedRequestsBoard";
import { getDictionary, hasLocale } from "@/lib/i18n";
import { getSampleRequests } from "@/lib/requests";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <PageHeading title={dict.home.title} intro={dict.home.intro} />
        <ButtonLink href={`/${lang}/requests/new`} className="shrink-0">
          {dict.home.submitRequest}
        </ButtonLink>
      </div>
      <Suspense
        fallback={
          <p role="status" className="mt-8 text-muted">
            {dict.home.loading}
          </p>
        }
      >
        <SubmittedRequestsBoard
          locale={lang}
          requests={getSampleRequests(lang)}
          errorLabels={dict.loadError}
          labels={{
            chartTitle: dict.home.chartTitle,
            empty: dict.home.empty,
            filter: dict.filter,
            status: dict.status,
            fields: dict.fields,
            departments: dict.departments,
          }}
        />
      </Suspense>
    </main>
  );
}
