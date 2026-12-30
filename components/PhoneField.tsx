import { phonePrefix } from "@/lib/profile";
import { FormField } from "./FormField";

type Props = { label: string; hint: string; error?: string };

/** Kuwait phone number. The country code is already there, so people type only 8 digits. */
export function PhoneField({ label, hint, error }: Props) {
  return (
    <FormField label={label} hint={hint} error={error}>
      {({ className, ...control }) => (
        // Phone numbers read left to right in both languages.
        <div dir="ltr" className="flex items-center gap-2">
          <span className="shrink-0 font-medium">{phonePrefix}</span>
          <input
            {...control}
            name="phone"
            type="tel"
            autoComplete="tel-national"
            maxLength={20}
            className={className}
          />
        </div>
      )}
    </FormField>
  );
}
