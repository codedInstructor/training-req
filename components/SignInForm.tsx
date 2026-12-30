"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { signIn } from "@/lib/authActions";
import type { Dictionary } from "@/lib/dictionaries/en";
import { isEmail } from "@/lib/profile";
import { Button } from "./Button";
import { FormError } from "./FormError";
import { FormField } from "./FormField";

type Props = {
  homeHref: string;
  labels: Dictionary["signIn"];
  accountLabels: Dictionary["account"];
};

type Errors = { email?: string; password?: string; save?: string };

export function SignInForm({ homeHref, labels, accountLabels }: Props) {
  const formRef = useRef<HTMLFormElement>(null);
  // Changes at once, so a fast double-click cannot send the form twice.
  const isSaving = useRef(false);
  const [errors, setErrors] = useState<Errors>({});
  const [saving, setSaving] = useState(false);

  // Take the user to the first field that needs fixing.
  useEffect(() => {
    formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [errors]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSaving.current) return;
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") ?? "").trim();
    const password = String(data.get("password") ?? "");

    const found: Errors = {};
    if (!isEmail(email)) found.email = accountLabels.errors.email;
    if (!password) found.password = accountLabels.errors.password;
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    isSaving.current = true;
    setSaving(true);
    // The call itself fails when there is no internet connection.
    const result = await signIn({ email, password }).catch(() => "failed" as const);

    if (result === "signedIn") {
      // Load the page again, so nothing from an earlier user stays in memory.
      window.location.assign(homeHref);
      return;
    }
    isSaving.current = false;
    setSaving(false);
    setErrors({ save: labels.errors[result] });
  }

  return (
    <form
      ref={formRef}
      method="post"
      noValidate
      onSubmit={handleSubmit}
      className="mt-8 grid gap-6 rounded-lg border border-line bg-surface p-4 sm:p-8"
    >
      <FormField label={accountLabels.fields.email} error={errors.email}>
        {(control) => <input {...control} name="email" type="email" autoComplete="email" dir="ltr" />}
      </FormField>
      <FormField label={accountLabels.fields.password} error={errors.password}>
        {(control) => (
          <input {...control} name="password" type="password" autoComplete="current-password" dir="ltr" />
        )}
      </FormField>
      <FormError message={errors.save} />
      <Button type="submit" disabled={saving}>
        {saving ? labels.submitting : labels.submit}
      </Button>
    </form>
  );
}
