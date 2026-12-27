"use client";

import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";

type Props = { target: Locale; label: string };

/** Opens the current screen in the other language. */
export function LanguageSwitch({ target, label }: Props) {
  const pathname = usePathname();
  const href = pathname.replace(/^\/[^/]+/, `/${target}`);

  // A plain link reloads the page, so the text direction changes everywhere.
  return (
    <a
      href={href}
      lang={target}
      hrefLang={target}
      className="inline-flex min-h-11 items-center rounded-md border border-white/40 px-4 font-medium hover:bg-white/10 focus-visible:outline-white"
    >
      {label}
    </a>
  );
}
