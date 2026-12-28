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
  error?: string;
  children: (control: ControlProps) => ReactNode;
};

/** Label and error message around any text box or dropdown. */
export function FormField({ label, error, children }: Props) {
  const id = useId();
  const errorId = `${id}-error`;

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
        "aria-describedby": error ? errorId : undefined,
      })}
      <FieldError id={errorId} message={error} />
    </div>
  );
}
