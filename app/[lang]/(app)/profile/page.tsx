import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { DeleteAccountButton } from "@/components/DeleteAccountButton";
import { LogOutButton } from "@/components/LogOutButton";
import { PageHeading } from "@/components/PageHeading";
import { ProfileCard } from "@/components/ProfileCard";
import { getDictionary, hasLocale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/profile">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return { title: getDictionary(lang).profile.title };
}

export default async function ProfilePage({ params }: PageProps<"/[lang]/profile">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { profile, account, departments, loadError } = getDictionary(lang);
  const signInHref = `/${lang}/sign-in`;

  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-8 sm:px-6 sm:py-12">
      <PageHeading title={profile.title} intro={profile.intro} />
      <Suspense
        fallback={
          <p role="status" className="mt-8 text-muted">
            {profile.loading}
          </p>
        }
      >
        <ProfileCard
          locale={lang}
          fields={account.fields}
          photoLabels={profile.photo}
          departments={departments}
          errorLabels={{ message: profile.loadError, retry: loadError.retry }}
        />
      </Suspense>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <LogOutButton signInHref={signInHref} labels={profile} />
        <DeleteAccountButton signInHref={signInHref} labels={profile} />
      </div>
    </main>
  );
}
