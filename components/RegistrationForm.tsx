"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { registerForCourse } from "@/lib/actions";
import type { Dictionary } from "@/lib/dictionaries/en";
import { Button } from "./Button";
import { DialogCloseButton } from "./DialogCloseButton";
import { FormError } from "./FormError";

type Props = { courseId: number; labels: Dictionary["registration"] };

/** Confirms a registration. The name and department come from the user's profile. */
export function RegistrationForm({ courseId, labels }: Props) {
  const successRef = useRef<HTMLParagraphElement>(null);
  // Changes at once, so a fast double-click cannot register twice.
  const isSaving = useRef(false);
  const [error, setError] = useState<string>();
  const [saving, setSaving] = useState(false);
  const [registered, setRegistered] = useState(false);

  // The form is gone, so move focus to the message for screen reader users.
  useEffect(() => {
    if (registered) successRef.current?.focus();
  }, [registered]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSaving.current) return;

    setError(undefined);
    isSaving.current = true;
    setSaving(true);
    // The call itself fails when there is no internet connection.
    const result = await registerForCourse(courseId).catch(() => "failed" as const);
    isSaving.current = false;
    setSaving(false);

    if (result === "registered") setRegistered(true);
    else setError(labels.errors[result]);
  }

  if (registered) {
    return (
      <div className="mt-4 grid gap-6">
        <p ref={successRef} tabIndex={-1} className="font-medium text-approved outline-none">
          {labels.success}
        </p>
        <DialogCloseButton>{labels.close}</DialogCloseButton>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4 grid gap-5">
      <p className="text-muted">{labels.fromProfile}</p>
      <FormError message={error} />
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button type="submit" disabled={saving}>
          {saving ? labels.submitting : labels.submit}
        </Button>
        <DialogCloseButton variant="secondary">{labels.cancel}</DialogCloseButton>
      </div>
    </form>
  );
}
