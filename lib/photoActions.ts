"use server";

import { revalidatePath } from "next/cache";
import { maxPhotoBytes } from "./photo";
import { erasePhoto, writePhoto } from "./photoData";

/** Every JPEG file starts with these bytes. */
function isJpeg(photo: ArrayBuffer): boolean {
  const [first, second, third] = new Uint8Array(photo);
  return first === 0xff && second === 0xd8 && third === 0xff;
}

/** Saves the signed-in user's photo. Returns false if it was not saved. */
export async function savePhoto(form: FormData): Promise<boolean> {
  // Anyone can call this directly, so check the file again.
  const file = form instanceof FormData ? form.get("photo") : null;
  if (!(file instanceof File) || file.size > maxPhotoBytes) return false;
  const photo = await file.arrayBuffer();
  if (!isJpeg(photo)) return false;

  const saved = await writePhoto(photo);
  // The photo is also in the header of every screen.
  if (saved) revalidatePath("/[lang]/(app)", "layout");
  return saved;
}

/** Removes the signed-in user's photo. Returns false if it is still there. */
export async function removePhoto(): Promise<boolean> {
  const removed = await erasePhoto();
  if (removed) revalidatePath("/[lang]/(app)", "layout");
  return removed;
}
