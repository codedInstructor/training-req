import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { authCookieOptions, getSupabaseConfig } from "./supabaseConfig";

/** Connects to the database as the signed-in user. Only the server uses it. */
export async function getSupabase() {
  // Load fresh data for each visit, not once when the app is built.
  await connection();
  const cookieStore = await cookies();
  const { url, key } = getSupabaseConfig();

  return createServerClient(url, key, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) cookieStore.set(name, value, options);
        } catch {
          // Screens cannot save cookies while they load. proxy.ts already keeps the sign-in fresh.
        }
      },
    },
    cookieOptions: authCookieOptions,
  });
}
