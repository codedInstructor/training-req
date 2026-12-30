import "server-only";
import type { Profile } from "./profile";
import { getSupabase } from "./supabase";

/** The signed-in user's profile. Returns null if it does not load. */
export async function getProfile(): Promise<Profile | null> {
  const supabase = await getSupabase();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return null;

  const { data, error } = await supabase
    .from("profiles")
    .select("name, department, date_of_birth, phone")
    .eq("id", auth.user.id)
    .abortSignal(AbortSignal.timeout(10_000))
    .single();

  if (error) {
    console.error("Could not load the profile:", error.message);
    return null;
  }
  return {
    name: data.name,
    email: auth.user.email ?? "",
    department: data.department,
    dateOfBirth: data.date_of_birth,
    phone: data.phone,
  };
}
