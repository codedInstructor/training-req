import { getSupabase } from "@/lib/supabase";
import { TokenStorage } from "./TokenStorage";

/**
 * Copies the signed-in user's token from the cookie to localStorage, where page scripts can read it.
 * Copies only the access token, which expires. The refresh token must stay in the cookie.
 */
export async function SignedInToken() {
  const supabase = await getSupabase();
  const { data } = await supabase.auth.getSession();
  return <TokenStorage token={data.session?.access_token ?? null} />;
}
