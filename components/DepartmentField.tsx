import type { Dictionary } from "@/lib/dictionaries/en";
import { departments } from "@/lib/departments";
import { FormField } from "./FormField";

type Props = {
  label: string;
  placeholder: string;
  options: Dictionary["departments"];
  error?: string;
};

export function DepartmentField({ label, placeholder, options, error }: Props) {
  return (
    <FormField label={label} error={error}>
      {(control) => (
        <select {...control} name="department" defaultValue="">
          <option value="" disabled>
            {placeholder}
          </option>
          {departments.map((department) => (
            <option key={department} value={department}>
              {options[department]}
            </option>
          ))}
        </select>
      )}
    </FormField>
  );
}
