import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { LanguageSwitch } from "./LanguageSwitch";

type Props = {
  locale: Locale;
  appName: string;
  switchLabel: string;
  /** Leave empty on the screens for signed-out visitors. */
  links?: { href: string; label: string }[];
};

export function SiteHeader({ locale, appName, switchLabel, links = [] }: Props) {
  return (
    <header className="bg-ink text-white">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-3 sm:px-6">
        <Link
          href={`/${locale}`}
          className="inline-flex min-h-11 items-center text-lg font-semibold focus-visible:outline-white"
        >
          {appName}
        </Link>
        <div className="flex flex-wrap items-center gap-1 sm:gap-4">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="inline-flex min-h-11 items-center rounded-md px-3 font-medium hover:bg-white/10 focus-visible:outline-white"
            >
              {label}
            </Link>
          ))}
          <LanguageSwitch target={locale === "ar" ? "en" : "ar"} label={switchLabel} />
        </div>
      </div>
    </header>
  );
}
