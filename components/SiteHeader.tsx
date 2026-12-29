import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { LanguageSwitch } from "./LanguageSwitch";

type Props = { locale: Locale; appName: string; coursesLabel: string; switchLabel: string };

export function SiteHeader({ locale, appName, coursesLabel, switchLabel }: Props) {
  return (
    <header className="bg-ink text-white">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href={`/${locale}`}
          className="inline-flex min-h-11 items-center text-lg font-semibold focus-visible:outline-white"
        >
          {appName}
        </Link>
        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <Link
            href={`/${locale}/courses`}
            className="inline-flex min-h-11 items-center rounded-md px-3 font-medium hover:bg-white/10 focus-visible:outline-white"
          >
            {coursesLabel}
          </Link>
          <LanguageSwitch target={locale === "ar" ? "en" : "ar"} label={switchLabel} />
        </div>
      </div>
    </header>
  );
}
