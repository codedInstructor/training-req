import type { ReactNode } from "react";

type Props = { label: string; children: ReactNode };

/** One detail on the profile, such as the phone number. */
export function ProfileField({ label, children }: Props) {
  return (
    <div className="min-w-0">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="mt-1 font-medium wrap-anywhere">{children}</dd>
    </div>
  );
}
