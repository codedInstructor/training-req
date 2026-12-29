import type { ReactNode } from "react";

type Props = { label: string; children: ReactNode; className?: string };

/** One fact about a course, such as its location. */
export function CourseDetail({ label, children, className = "" }: Props) {
  return (
    <div className={`min-w-0 ${className}`}>
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="wrap-anywhere">{children}</dd>
    </div>
  );
}
