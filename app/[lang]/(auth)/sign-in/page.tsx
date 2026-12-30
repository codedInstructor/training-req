import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AuthScreen } from "@/components/AuthScreen";
import { SignInForm } from "@/components/SignInForm";
import { getDictionary, hasLocale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/sign-in">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return { title: getDictionary(lang).signIn.title };
}

export default async function SignInPage({ params }: PageProps<"/[lang]/sign-in">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const labels = dict.signIn;

  return (
    <AuthScreen
      title={labels.title}
      intro={labels.intro}
      other={{ text: labels.otherText, link: labels.otherLink, href: `/${lang}/sign-up` }}
    >
      <SignInForm
        homeHref={`/${lang}`}
        labels={labels}
        accountLabels={dict.account}
      />
    </AuthScreen>
  );
}
