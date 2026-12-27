import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, hasLocale, localeCookie, type Locale } from "@/lib/i18n";

function preferredLocale(request: NextRequest): Locale {
  const saved = request.cookies.get(localeCookie)?.value;
  if (hasLocale(saved)) return saved;

  const browserLanguages = (request.headers.get("accept-language") ?? "")
    .split(",")
    .map((entry) => entry.trim().slice(0, 2).toLowerCase());
  return browserLanguages.find(hasLocale) ?? defaultLocale;
}

/** Sends visitors to /en or /ar and remembers the language they last used. */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const current = pathname.split("/")[1];

  if (hasLocale(current)) {
    const response = NextResponse.next();
    response.cookies.set(localeCookie, current, {
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
    return response;
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${preferredLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip Next.js internals and files such as favicon.ico.
  matcher: ["/((?!_next|.*\\..*).*)"],
};
