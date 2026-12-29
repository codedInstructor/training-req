import "server-only";
import { createClient } from "@supabase/supabase-js";

/** Connects to the database. Only the server uses it. */
export function getSupabase() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error("Add SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY to .env.local");

  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}
