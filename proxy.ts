import { createServerClient } from "@supabase/ssr";
import { isAuthRetryableFetchError } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, hasLocale, localeCookie, type Locale } from "@/lib/i18n";
import { authCookieOptions, getSupabaseConfig } from "@/lib/supabaseConfig";

/** The only screens that open without signing in. */
const signedOutScreens = ["sign-in", "sign-up"];

function preferredLocale(request: NextRequest): Locale {
  const saved = request.cookies.get(localeCookie)?.value;
  if (hasLocale(saved)) return saved;

  const browserLanguages = (request.headers.get("accept-language") ?? "")
    .split(",")
    .map((entry) => entry.trim().slice(0, 2).toLowerCase());
  return browserLanguages.find(hasLocale) ?? defaultLocale;
}

function redirectTo(request: NextRequest, pathname: string) {
  const url = request.nextUrl.clone();
  url.pathname = pathname;
  return NextResponse.redirect(url);
}

/**
 * Sends visitors to /en or /ar, remembers the language they last used,
 * and keeps every screen except sign in and sign up for signed-in users.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const [, current, screen = ""] = pathname.split("/");

  if (!hasLocale(current)) {
    return redirectTo(request, `/${preferredLocale(request)}${pathname === "/" ? "" : pathname}`);
  }

  const { url, key } = getSupabaseConfig();
  let applySession = (response: NextResponse) => response;
  const supabase = createServerClient(url, key, {
    cookieOptions: authCookieOptions,
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(cookiesToSet, headers) {
        // The screen that loads next needs the new cookies too.
        for (const { name, value } of cookiesToSet) request.cookies.set(name, value);
        applySession = (response) => {
          for (const { name, value, options } of cookiesToSet) response.cookies.set(name, value, options);
          for (const [name, value] of Object.entries(headers)) response.headers.set(name, value);
          return response;
        };
      },
    },
  });

  // Asks Supabase, so a deleted account is signed out everywhere at once.
  const { data, error } = await supabase.auth.getUser();
  const isSignedIn = data.user !== null;
  // When Supabase does not answer, let the screen show its own error. The database still checks the user.
  const isUnknown = isAuthRetryableFetchError(error);
  const isSignedOutScreen = signedOutScreens.includes(screen);

  let response: NextResponse;
  if (!isSignedIn && !isUnknown && !isSignedOutScreen) {
    response = redirectTo(request, `/${current}/sign-in`);
  } else if (isSignedIn && isSignedOutScreen) {
    response = redirectTo(request, `/${current}`);
  } else {
    response = NextResponse.next({ request });
  }

  response.cookies.set(localeCookie, current, { maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
  return applySession(response);
}

export const config = {
  // Skip Next.js internals, photos (they have no language and check the user themselves) and files such as favicon.ico.
  matcher: ["/((?!_next|photos/|.*\\..*).*)"],
};
