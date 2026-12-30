import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AuthScreen } from "@/components/AuthScreen";
import { SignUpForm } from "@/components/SignUpForm";
import { getDictionary, hasLocale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/sign-up">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return { title: getDictionary(lang).signUp.title };
}

export default async function SignUpPage({ params }: PageProps<"/[lang]/sign-up">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const labels = dict.signUp;

  return (
    <AuthScreen
      title={labels.title}
      intro={labels.intro}
      other={{ text: labels.otherText, link: labels.otherLink, href: `/${lang}/sign-in` }}
    >
      <SignUpForm
        homeHref={`/${lang}`}
        labels={labels}
        accountLabels={dict.account}
        departmentLabels={dict.departments}
      />
    </AuthScreen>
  );
}
