import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { TokenStorage } from "@/components/TokenStorage";
import { getDictionary, hasLocale } from "@/lib/i18n";

/** Screens for signed-out visitors, without links to the other screens. */
export default async function AuthLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <SiteHeader locale={lang} appName={dict.appName} switchLabel={dict.switchLanguage} />
      {children}
      <TokenStorage token={null} />
    </>
  );
}
