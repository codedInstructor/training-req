import "server-only";
import { cache } from "react";
import { getPhotoLinks } from "./photoData";
import type { Profile, Role } from "./profile";
import { getSupabase } from "./supabase";

/**
 * The signed-in user's profile and a link to their photo. Returns null if it does not load.
 * The header and the profile screen share one load.
 */
export const getProfile = cache(async (): Promise<(Profile & { photo: string | null }) | null> => {
  const supabase = await getSupabase();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return null;

  const [{ data, error }, photos] = await Promise.all([
    supabase
      .from("profiles")
      .select("name, department, date_of_birth, phone")
      .eq("id", auth.user.id)
      .abortSignal(AbortSignal.timeout(10_000))
      .single(),
    getPhotoLinks(),
  ]);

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
    photo: photos.get(auth.user.id) ?? null,
  };
});

/** The signed-in user's role. Returns null if it does not load. */
export async function getRole(): Promise<Role | null> {
  const supabase = await getSupabase();
  // The database only returns the user's own profile.
  const { data, error } = await supabase
    .from("profiles")
    .select("role")
    .abortSignal(AbortSignal.timeout(10_000))
    .single();

  if (error) {
    console.error("Could not load the role:", error.message);
    return null;
  }
  return data.role;
}
