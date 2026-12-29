"use client";

import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from "react";
import { submitRequest } from "@/lib/actions";
import { isTodayOrLater } from "@/lib/dates";
import { departments, isDepartment } from "@/lib/departments";
import type { Dictionary } from "@/lib/dictionaries/en";
import type { Locale } from "@/lib/i18n";
import { parseAmount, type Currency } from "@/lib/money";
import { Button } from "./Button";
import { ButtonLink } from "./ButtonLink";
import { FormField } from "./FormField";
import { PriceField } from "./PriceField";
import { RequestSuccess } from "./RequestSuccess";
import { StartDateField } from "./StartDateField";
import { YesNoField, type YesNo } from "./YesNoField";

type FieldName =
  | "employee"
  | "department"
  | "training"
  | "startsOn"
  | "reason"
  | "hasProvider"
  | "provider"
  | "price";
type Errors = Partial<Record<FieldName | "save", string>>;

type Props = {
  locale: Locale;
  homeHref: string;
  labels: Dictionary["form"];
  departmentLabels: Dictionary["departments"];
  currencyNames: Dictionary["currencies"];
  dayDetailsLabels: Dictionary["dayDetails"];
  conversionLabels: Dictionary["conversion"];
  successLabels: Dictionary["success"];
};

export function RequestForm({
  locale,
  homeHref,
  labels,
  departmentLabels,
  currencyNames,
  dayDetailsLabels,
  conversionLabels,
  successLabels,
}: Props) {
  const formRef = useRef<HTMLFormElement>(null);
  // Changes at once, so a fast double-click cannot save the request twice.
  const isSaving = useRef(false);
  const [startsOn, setStartsOn] = useState("");
  const [hasProvider, setHasProvider] = useState<YesNo | null>(null);
  const [priceText, setPriceText] = useState("");
  const [currency, setCurrency] = useState<Currency>("KWD");
  const [errors, setErrors] = useState<Errors>({});
  const [saving, setSaving] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Next.js keeps this screen alive after leaving it, so show a fresh form next time.
  useLayoutEffect(() => () => setSubmitted(false), []);

  // Take the employee to the first field that needs fixing.
  useEffect(() => {
    formRef.current
      ?.querySelector<HTMLElement>('[aria-invalid="true"], [data-invalid="true"]')
      ?.focus();
  }, [errors]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSaving.current) return;
    const data = new FormData(event.currentTarget);
    const text = (name: FieldName) => String(data.get(name) ?? "").trim();

    const employee = text("employee");
    const department = text("department");
    const training = text("training");
    const reason = text("reason");
    const provider = hasProvider === "yes" ? text("provider") : "";

    const amount = parseAmount(priceText, currency);
    const price = amount === null ? null : { amount, currency };

    const found: Errors = {};
    if (!employee) found.employee = labels.errors.employee;
    if (!isDepartment(department)) found.department = labels.errors.department;
    if (!training) found.training = labels.errors.training;
    if (!startsOn) found.startsOn = labels.errors.startsOn;
    else if (!isTodayOrLater(startsOn)) found.startsOn = labels.errors.startsOnPast;
    if (!reason) found.reason = labels.errors.reason;
    if (!hasProvider) found.hasProvider = labels.errors.hasProvider;
    if (hasProvider === "yes" && !provider) found.provider = labels.errors.provider;
    if (priceText.trim() && !price) found.price = labels.errors.price;

    if (Object.keys(found).length > 0 || !isDepartment(department)) {
      setErrors(found);
      return;
    }

    setErrors({});
    isSaving.current = true;
    setSaving(true);
    const request = { employee, department, training, startsOn, reason, provider, price };
    // The call itself fails when there is no internet connection.
    const saved = await submitRequest(request).catch(() => false);
    isSaving.current = false;
    setSaving(false);

    if (!saved) {
      setErrors({ save: labels.errors.save });
      return;
    }
    setStartsOn("");
    setHasProvider(null);
    setPriceText("");
    setCurrency("KWD");
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <RequestSuccess
        homeHref={homeHref}
        labels={successLabels}
        onSubmitAnother={() => setSubmitted(false)}
      />
    );
  }

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit}
      className="mt-8 grid gap-6 rounded-lg border border-line bg-surface p-4 sm:p-8"
    >
      <FormField label={labels.employee} error={errors.employee}>
        {(control) => (
          <input {...control} name="employee" type="text" autoComplete="name" maxLength={100} dir="auto" />
        )}
      </FormField>

      <FormField label={labels.department} error={errors.department}>
        {(control) => (
          <select {...control} name="department" defaultValue="">
            <option value="" disabled>
              {labels.departmentPlaceholder}
            </option>
            {departments.map((department) => (
              <option key={department} value={department}>
                {departmentLabels[department]}
              </option>
            ))}
          </select>
        )}
      </FormField>

      <FormField label={labels.training} error={errors.training}>
        {(control) => <input {...control} name="training" type="text" maxLength={150} dir="auto" />}
      </FormField>

      <StartDateField
        label={labels.startsOn}
        value={startsOn}
        error={errors.startsOn}
        locale={locale}
        detailsLabels={dayDetailsLabels}
        onChange={setStartsOn}
      />

      <FormField label={labels.reason} error={errors.reason}>
        {(control) => <textarea {...control} name="reason" rows={4} maxLength={500} dir="auto" />}
      </FormField>

      <YesNoField
        name="hasProvider"
        label={labels.hasProvider}
        options={{ yes: labels.yes, no: labels.no }}
        value={hasProvider}
        error={errors.hasProvider}
        onChange={setHasProvider}
      />

      {hasProvider === "yes" && (
        <FormField label={labels.provider} error={errors.provider}>
          {(control) => <input {...control} name="provider" type="text" maxLength={100} dir="auto" />}
        </FormField>
      )}

      <PriceField
        label={labels.price}
        currencyLabel={labels.currency}
        errorMessage={labels.errors.price}
        amount={priceText}
        currency={currency}
        locale={locale}
        currencyNames={currencyNames}
        conversionLabels={conversionLabels}
        onAmountChange={setPriceText}
        onCurrencyChange={setCurrency}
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
        <ButtonLink href={homeHref} variant="secondary">
          {labels.cancel}
        </ButtonLink>
      </div>
    </form>
  );
}
