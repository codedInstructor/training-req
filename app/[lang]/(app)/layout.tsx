import { notFound } from "next/navigation";
import { Suspense } from "react";
import { HeaderLink } from "@/components/HeaderLink";
import { SignedInToken } from "@/components/SignedInToken";
import { SiteHeader } from "@/components/SiteHeader";
import { UserLink } from "@/components/UserLink";
import { getDictionary, hasLocale } from "@/lib/i18n";

/** Screens for signed-in users. proxy.ts sends everyone else to the sign-in screen. */
export default async function AppLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const profileLink = { href: `/${lang}/profile`, label: dict.profile.navLabel };

  return (
    <>
      <SiteHeader
        locale={lang}
        appName={dict.appName}
        switchLabel={dict.switchLanguage}
        links={[{ href: `/${lang}/courses`, label: dict.courses.navLabel }]}
        user={
          <Suspense
            fallback={<HeaderLink href={profileLink.href}>{profileLink.label}</HeaderLink>}
          >
            <UserLink {...profileLink} />
          </Suspense>
        }
      />
      {children}
      <Suspense fallback={null}>
        <SignedInToken />
      </Suspense>
    </>
  );
}
