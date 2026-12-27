import type { Locale } from "@/lib/i18n";
import { LanguageSwitch } from "./LanguageSwitch";

type Props = { locale: Locale; appName: string; switchLabel: string };

export function SiteHeader({ locale, appName, switchLabel }: Props) {
  return (
    <header className="bg-ink text-white">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <span className="text-lg font-semibold">{appName}</span>
        <LanguageSwitch target={locale === "ar" ? "en" : "ar"} label={switchLabel} />
      </div>
    </header>
  );
}
