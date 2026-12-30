"use client";

import { useRef, useState, type ChangeEvent } from "react";
import type { Dictionary } from "@/lib/dictionaries/en";
import { removePhoto, savePhoto } from "@/lib/photoActions";
import { preparePhoto } from "@/lib/preparePhoto";
import { Avatar } from "./Avatar";
import { Button } from "./Button";
import { FormError } from "./FormError";

type Labels = Dictionary["profile"]["photo"];
type Props = { name: string; photo: string | null; labels: Labels };

/** Shows the user's photo, and lets them add, change or remove it. */
export function PhotoEditor({ name, photo, labels }: Props) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState<"saving" | "removing" | null>(null);
  const [error, setError] = useState<"unreadable" | "saveError" | "removeError" | null>(null);

  async function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    // So choosing the same file again also counts as a change.
    event.target.value = "";
    if (!file) return;

    setError(null);
    setBusy("saving");
    const prepared = await preparePhoto(file);
    if (prepared) {
      const form = new FormData();
      form.set("photo", prepared, "photo.jpg");
      if (!(await savePhoto(form).catch(() => false))) setError("saveError");
    } else {
      setError("unreadable");
    }
    setBusy(null);
  }

  async function handleRemove() {
    setError(null);
    setBusy("removing");
    if (!(await removePhoto().catch(() => false))) setError("removeError");
    setBusy(null);
  }

  return (
    <div className="grid gap-4">
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
        <Avatar name={name} photo={photo} size="large" />
        <div className="grid gap-3 text-center sm:text-start">
          <p className="text-sm text-muted">{labels.hint}</p>
          <div className="flex flex-wrap justify-center gap-3 sm:justify-start">
            <input ref={input} type="file" accept="image/*" hidden onChange={handleFile} />
            <Button variant="secondary" disabled={busy !== null} onClick={() => input.current?.click()}>
              {busy === "saving" ? labels.saving : photo ? labels.change : labels.add}
            </Button>
            {photo && (
              <Button variant="danger" disabled={busy !== null} onClick={handleRemove}>
                {busy === "removing" ? labels.removing : labels.remove}
              </Button>
            )}
          </div>
        </div>
      </div>
      <FormError message={error ? labels[error] : undefined} />
    </div>
  );
}
