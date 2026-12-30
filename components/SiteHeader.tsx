import Link from "next/link";
import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { HeaderLink } from "./HeaderLink";
import { LanguageSwitch } from "./LanguageSwitch";

type Props = {
  locale: Locale;
  appName: string;
  switchLabel: string;
  /** Leave empty on the screens for signed-out visitors. */
  links?: { href: string; label: string }[];
  /** The signed-in user, shown after the links. */
  user?: ReactNode;
};

export function SiteHeader({ locale, appName, switchLabel, links = [], user }: Props) {
  return (
    <header className="bg-ink text-white">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-3 sm:px-6">
        <Link
          href={`/${locale}`}
          className="inline-flex min-h-11 items-center text-lg font-semibold focus-visible:outline-white"
        >
          {appName}
        </Link>
        {/* On phones, the links go on their own row under the name and language. */}
        {(links.length > 0 || user) && (
          <nav className="order-last -mx-3 flex w-full flex-wrap items-center gap-1 sm:order-none sm:mx-0 sm:ms-auto sm:w-auto sm:gap-4">
            {links.map(({ href, label }) => (
              <HeaderLink key={href} href={href}>
                {label}
              </HeaderLink>
            ))}
            {user}
          </nav>
        )}
        <LanguageSwitch target={locale === "ar" ? "en" : "ar"} label={switchLabel} />
      </div>
    </header>
  );
}
