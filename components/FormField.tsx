import { useId, type ReactNode } from "react";
import { FieldError } from "./FieldError";

type ControlProps = {
  id: string;
  className: string;
  "aria-invalid": boolean;
  "aria-describedby": string | undefined;
};

type Props = {
  label: string;
  /** Short help that shows until there is an error. */
  hint?: string;
  error?: string;
  children: (control: ControlProps) => ReactNode;
};

/** Label and error message around any text box or dropdown. */
export function FormField({ label, hint, error, children }: Props) {
  const id = useId();
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-medium">
        {label}
      </label>
      {children({
        id,
        className: `block min-h-11 w-full rounded-md border bg-surface px-3 py-2 ${
          error ? "border-rejected" : "border-control"
        }`,
        "aria-invalid": Boolean(error),
        "aria-describedby": error ? errorId : hint ? hintId : undefined,
      })}
      {hint && !error && (
        <p id={hintId} className="mt-1.5 text-sm text-muted">
          {hint}
        </p>
      )}
      <FieldError id={errorId} message={error} />
    </div>
  );
}
