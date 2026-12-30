import "server-only";
import { photoType } from "./photo";
import { getSupabase } from "./supabase";

const bucket = "profile-photos";
const photoPath = (userId: string) => `${userId}/photo`;

type VisiblePhoto = { user_id: string; updated_at: string };

/**
 * Links to the photos this user may see, by user ID: a manager gets all of them, an employee only their own.
 * The database decides this. If the photos do not load, screens show first letters instead.
 */
export async function getPhotoLinks(): Promise<Map<string, string>> {
  const supabase = await getSupabase();
  const { data, error } = await supabase
    .rpc("visible_photos")
    .abortSignal(AbortSignal.timeout(10_000));

  if (error) {
    console.error("Could not load the photos:", error.message);
    return new Map();
  }
  // The time changes the link, so browsers load a new photo at once.
  return new Map(
    (data as VisiblePhoto[]).map((photo) => [photo.user_id, `/photos/${photo.user_id}?v=${Date.parse(photo.updated_at)}`]),
  );
}

/** The photo itself. Returns null if there is none, or if this user may not see it. */
export async function readPhoto(userId: string): Promise<Blob | null> {
  const supabase = await getSupabase();
  const { data } = await supabase.storage.from(bucket).download(
    photoPath(userId),
    // Without this, Supabase can still send a photo that was just replaced or removed.
    { cacheNonce: crypto.randomUUID() },
    { cache: "no-store", signal: AbortSignal.timeout(10_000) },
  );
  return data;
}

/** Saves the signed-in user's photo in place of the old one. */
export async function writePhoto(photo: ArrayBuffer): Promise<boolean> {
  const supabase = await getSupabase();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return false;

  const { error } = await supabase.storage
    .from(bucket)
    .upload(photoPath(auth.user.id), photo, { contentType: photoType, cacheControl: "0", upsert: true });
  if (error) console.error("Could not save the photo:", error.message);
  return !error;
}

/** Deletes the signed-in user's photo. Also returns true if there was none. */
export async function erasePhoto(): Promise<boolean> {
  const supabase = await getSupabase();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return false;

  const { error } = await supabase.storage.from(bucket).remove([photoPath(auth.user.id)]);
  if (error) console.error("Could not remove the photo:", error.message);
  return !error;
}
