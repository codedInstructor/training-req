import type { ReactNode } from "react";

type Props = { label: string; children: ReactNode; className?: string };

export function DayDetail({ label, children, className = "" }: Props) {
  return (
    <div className={className}>
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="font-medium">{children}</dd>
    </div>
  );
}
