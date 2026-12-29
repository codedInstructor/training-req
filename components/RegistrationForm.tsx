"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { registerForCourse } from "@/lib/actions";
import { isDepartment } from "@/lib/departments";
import type { Dictionary } from "@/lib/dictionaries/en";
import { Button } from "./Button";
import { DepartmentField } from "./DepartmentField";
import { DialogCloseButton } from "./DialogCloseButton";
import { FormField } from "./FormField";

type Props = {
  courseId: number;
  labels: Dictionary["registration"];
  departmentLabels: Dictionary["departments"];
};

type Errors = { employee?: string; department?: string; save?: string };

export function RegistrationForm({ courseId, labels, departmentLabels }: Props) {
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLParagraphElement>(null);
  // Changes at once, so a fast double-click cannot register twice.
  const isSaving = useRef(false);
  const [errors, setErrors] = useState<Errors>({});
  const [saving, setSaving] = useState(false);
  const [registered, setRegistered] = useState(false);

  // Take the employee to the first field that needs fixing.
  useEffect(() => {
    formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [errors]);

  // The form is gone, so move focus to the message for screen reader users.
  useEffect(() => {
    if (registered) successRef.current?.focus();
  }, [registered]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSaving.current) return;
    const data = new FormData(event.currentTarget);
    const employee = String(data.get("employee") ?? "").trim();
    const department = data.get("department");

    if (!employee || !isDepartment(department)) {
      setErrors({
        employee: employee ? undefined : labels.errors.employee,
        department: isDepartment(department) ? undefined : labels.errors.department,
      });
      return;
    }

    setErrors({});
    isSaving.current = true;
    setSaving(true);
    // The call itself fails when there is no internet connection.
    const result = await registerForCourse({ courseId, employee, department }).catch(
      () => "failed" as const,
    );
    isSaving.current = false;
    setSaving(false);

    if (result === "registered") setRegistered(true);
    else setErrors({ save: labels.errors[result] });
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
    <form ref={formRef} noValidate onSubmit={handleSubmit} className="mt-6 grid gap-5">
      <FormField label={labels.employee} error={errors.employee}>
        {(control) => (
          <input {...control} name="employee" type="text" autoComplete="name" maxLength={100} dir="auto" />
        )}
      </FormField>
      <DepartmentField
        label={labels.department}
        placeholder={labels.departmentPlaceholder}
        options={departmentLabels}
        error={errors.department}
      />
      {errors.save && (
        <p role="alert" className="rounded-md bg-rejected-soft p-3 text-rejected">
          {errors.save}
        </p>
      )}
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button type="submit" disabled={saving}>
          {saving ? labels.submitting : labels.submit}
        </Button>
        <DialogCloseButton variant="secondary">{labels.cancel}</DialogCloseButton>
      </div>
    </form>
  );
}
