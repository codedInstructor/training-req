import type { ReactNode } from "react";

type Props = { label: string; children: ReactNode; className?: string };

/** One value in a request. The label shows on cards; in the wide layout the column header replaces it. */
export function RequestField({ label, children, className = "" }: Props) {
  return (
    <div className={`min-w-0 ${className}`}>
      <dt className="text-sm text-muted xl:sr-only">{label}</dt>
      <dd className="wrap-anywhere">{children}</dd>
    </div>
  );
}
