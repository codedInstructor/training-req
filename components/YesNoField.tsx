import { useId } from "react";
import { FieldError } from "./FieldError";

export type YesNo = "yes" | "no";

type Props = {
  name: string;
  label: string;
  options: Record<YesNo, string>;
  value: YesNo | null;
  error?: string;
  onChange: (value: YesNo) => void;
};

export function YesNoField({ name, label, options, value, error, onChange }: Props) {
  const errorId = `${useId()}-error`;

  return (
    <fieldset aria-describedby={error ? errorId : undefined}>
      <legend className="mb-1.5 font-medium">{label}</legend>
      <div className="flex gap-3">
        {(["yes", "no"] as const).map((option) => (
          <label
            key={option}
            className={`flex min-h-11 flex-1 cursor-pointer items-center gap-2.5 rounded-md border bg-surface px-4 sm:flex-none sm:px-6 ${
              error ? "border-rejected" : value === option ? "border-brand" : "border-control"
            }`}
          >
            <input
              type="radio"
              name={name}
              value={option}
              checked={value === option}
              data-invalid={Boolean(error)}
              onChange={() => onChange(option)}
              className="size-4 accent-brand"
            />
            {options[option]}
          </label>
        ))}
      </div>
      <FieldError id={errorId} message={error} />
    </fieldset>
  );
}
