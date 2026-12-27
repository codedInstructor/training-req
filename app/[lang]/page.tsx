import { notFound } from "next/navigation";
import { PageHeading } from "@/components/PageHeading";
import { RequestsBoard } from "@/components/RequestsBoard";
import { formatCost, formatDate } from "@/lib/format";
import { getDictionary, hasLocale } from "@/lib/i18n";
import { getRequests } from "@/lib/requests";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  // Text is picked and formatted here, so the browser only gets one language.
  const requests = getRequests().map((request) => ({
    id: request.id,
    employee: request.employee[lang],
    department: request.department[lang],
    course: request.course[lang],
    provider: request.provider[lang],
    submitted: formatDate(request.submittedOn, lang),
    starts: formatDate(request.startsOn, lang),
    cost: formatCost(request.costKwd, lang),
    status: request.status,
  }));

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <PageHeading title={dict.home.title} intro={dict.home.intro} />
      <RequestsBoard
        requests={requests}
        labels={{
          empty: dict.home.empty,
          filter: dict.filter,
          status: dict.status,
          fields: dict.fields,
        }}
      />
    </main>
  );
}
