import { notFound } from "next/navigation";
import { Suspense } from "react";
import { HomeContent } from "@/components/HomeContent";
import { getDictionary, hasLocale } from "@/lib/i18n";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <Suspense
        fallback={
          <p role="status" className="text-muted">
            {dict.home.loading}
          </p>
        }
      >
        <HomeContent locale={lang} dict={dict} />
      </Suspense>
    </main>
  );
}
