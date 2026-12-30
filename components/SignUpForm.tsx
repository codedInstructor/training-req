"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { signUp } from "@/lib/authActions";
import { isBirthDate } from "@/lib/dates";
import { isDepartment } from "@/lib/departments";
import type { Dictionary } from "@/lib/dictionaries/en";
import { isEmail, isPasswordLength, parsePhone, type NewAccount } from "@/lib/profile";
import { Button } from "./Button";
import { DepartmentField } from "./DepartmentField";
import { FormError } from "./FormError";
import { FormField } from "./FormField";
import { PhoneField } from "./PhoneField";

type Props = {
  homeHref: string;
  labels: Dictionary["signUp"];
  accountLabels: Dictionary["account"];
  departmentLabels: Dictionary["departments"];
};

type Errors = Partial<Record<keyof NewAccount | "save", string>>;

export function SignUpForm({ homeHref, labels, accountLabels, departmentLabels }: Props) {
  const { fields, errors: messages } = accountLabels;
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
    const text = (name: keyof NewAccount) => String(data.get(name) ?? "").trim();

    const name = text("name");
    const email = text("email");
    // Spaces can be part of a password.
    const password = String(data.get("password") ?? "");
    const department = text("department");
    const dateOfBirth = text("dateOfBirth");
    const phone = parsePhone(text("phone"));

    const found: Errors = {};
    if (!name) found.name = messages.name;
    if (!isEmail(email)) found.email = messages.email;
    if (!isPasswordLength(password)) found.password = messages.passwordLength;
    if (!isDepartment(department)) found.department = messages.department;
    if (!isBirthDate(dateOfBirth)) found.dateOfBirth = messages.dateOfBirth;
    if (!phone) found.phone = messages.phone;
    setErrors(found);
    if (Object.keys(found).length > 0 || !isDepartment(department) || !phone) return;

    isSaving.current = true;
    setSaving(true);
    const account = { name, email, password, department, dateOfBirth, phone };
    // The call itself fails when there is no internet connection.
    const result = await signUp(account).catch(() => "failed" as const);

    if (result === "signedIn") {
      // Load the page again, so nothing from an earlier user stays in memory.
      window.location.assign(homeHref);
      return;
    }
    isSaving.current = false;
    setSaving(false);
    if (result === "emailTaken" || result === "emailRefused") setErrors({ email: labels.errors[result] });
    else if (result === "weakPassword") setErrors({ password: labels.errors.weakPassword });
    else setErrors({ save: labels.errors[result] });
  }

  return (
    <form
      ref={formRef}
      method="post"
      noValidate
      onSubmit={handleSubmit}
      className="mt-8 grid gap-6 rounded-lg border border-line bg-surface p-4 sm:p-8"
    >
      <FormField label={fields.name} error={errors.name}>
        {(control) => (
          <input {...control} name="name" type="text" autoComplete="name" maxLength={100} dir="auto" />
        )}
      </FormField>
      <FormField label={fields.email} error={errors.email}>
        {(control) => <input {...control} name="email" type="email" autoComplete="email" dir="ltr" />}
      </FormField>
      <FormField label={fields.password} hint={accountLabels.passwordHint} error={errors.password}>
        {(control) => (
          <input {...control} name="password" type="password" autoComplete="new-password" dir="ltr" />
        )}
      </FormField>
      <DepartmentField
        label={fields.department}
        placeholder={accountLabels.departmentPlaceholder}
        options={departmentLabels}
        error={errors.department}
      />
      <FormField label={fields.dateOfBirth} error={errors.dateOfBirth}>
        {(control) => <input {...control} name="dateOfBirth" type="date" min="1900-01-01" autoComplete="bday" />}
      </FormField>
      <PhoneField label={fields.phone} hint={accountLabels.phoneHint} error={errors.phone} />
      <FormError message={errors.save} />
      <Button type="submit" disabled={saving}>
        {saving ? labels.submitting : labels.submit}
      </Button>
    </form>
  );
}
