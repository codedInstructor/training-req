import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { getDictionary, getDirection, hasLocale, locales } from "@/lib/i18n";
import "../globals.css";

// One typeface that covers both Latin and Arabic letters.
const plex = IBM_Plex_Sans_Arabic({
  variable: "--font-plex",
  subsets: ["latin", "arabic"],
  weight: ["400", "500", "600"],
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  return { title: dict.appName, description: dict.metaDescription };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <html lang={lang} dir={getDirection(lang)} className={plex.variable}>
      <body className="min-h-dvh font-sans antialiased">
        <SiteHeader
          locale={lang}
          appName={dict.appName}
          coursesLabel={dict.courses.navLabel}
          switchLabel={dict.switchLanguage}
        />
        {children}
      </body>
    </html>
  );
}
