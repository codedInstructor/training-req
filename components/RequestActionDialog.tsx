"use client";

import { useRef, useState, type FormEvent } from "react";
import type { Dictionary } from "@/lib/dictionaries/en";
import { maxNoteLength, type TrainingRequest, type UpdateResult } from "@/lib/requests";
import { Button } from "./Button";
import { Dialog } from "./Dialog";
import { DialogCloseButton } from "./DialogCloseButton";
import { FormError } from "./FormError";
import { FormField } from "./FormField";

type Labels = Dictionary["requestActions"];

type Props = {
  request: TrainingRequest;
  labels: Labels["approved"] & Pick<Labels, "cancel" | "errors">;
  /** Leave empty when the user cannot add a note. */
  noteLabel?: string;
  variant: "primary" | "danger";
  onConfirm: (note: string) => Promise<UpdateResult>;
  onClose: () => void;
};

/** Asks the user to confirm before a request changes. */
export function RequestActionDialog({
  request,
  labels,
  noteLabel,
  variant,
  onConfirm,
  onClose,
}: Props) {
  // Changes at once, so a fast double-click cannot send the change twice.
  const isSaving = useRef(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string>();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSaving.current) return;
    const note = String(new FormData(event.currentTarget).get("note") ?? "");

    setError(undefined);
    isSaving.current = true;
    setSaving(true);
    // The call itself fails when there is no internet connection.
    const result = await onConfirm(note).catch(() => "failed" as const);
    isSaving.current = false;
    setSaving(false);

    if (result === "saved") onClose();
    else setError(labels.errors[result]);
  }

  return (
    <Dialog title={labels.title} onClose={onClose}>
      <form onSubmit={handleSubmit} className="mt-4 grid gap-5">
        <div>
          <p className="font-medium wrap-anywhere">
            <bdi>{request.training}</bdi>
          </p>
          <p className="text-muted wrap-anywhere">
            <bdi>{request.employee}</bdi>
          </p>
        </div>
        <p>{labels.warning}</p>
        {noteLabel && (
          <FormField label={noteLabel}>
            {(control) => (
              <textarea {...control} name="note" rows={3} maxLength={maxNoteLength} dir="auto" />
            )}
          </FormField>
        )}
        <FormError message={error} />
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button type="submit" variant={variant} disabled={saving}>
            {saving ? labels.saving : labels.confirm}
          </Button>
          <DialogCloseButton variant="secondary">{labels.cancel}</DialogCloseButton>
        </div>
      </form>
    </Dialog>
  );
}
