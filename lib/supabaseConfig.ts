/** The database address and key, for the server and proxy.ts. */
export function getSupabaseConfig() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error("Add SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY to .env.local");
  return { url, key };
}

/** Page scripts cannot read the sign-in cookie, and live sites only send it over HTTPS. */
export const authCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
};
