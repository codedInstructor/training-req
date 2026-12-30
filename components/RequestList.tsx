import type { CSSProperties } from "react";
import type { Dictionary } from "@/lib/dictionaries/en";
import type { Locale } from "@/lib/i18n";
import type { Role } from "@/lib/profile";
import type { TrainingRequest } from "@/lib/requests";
import { RequestItem } from "./RequestItem";

export type RequestLabels = Pick<Dictionary, "fields" | "departments" | "status" | "requestActions">;

// Shared by the header and every row, so the columns line up.
const columns = {
  "--request-columns": "1.3fr 1.6fr 1.8fr 0.9fr 1fr 1fr 0.9fr",
} as CSSProperties;

type Props = {
  requests: TrainingRequest[];
  role: Role;
  locale: Locale;
  labels: RequestLabels;
};

export function RequestList({ requests, role, locale, labels }: Props) {
  const { fields } = labels;
  const headings = [
    fields.employee,
    fields.training,
    fields.reason,
    fields.price,
    fields.starts,
    fields.submitted,
    fields.status,
  ];

  return (
    <div
      style={columns}
      className="xl:overflow-hidden xl:rounded-lg xl:border xl:border-line xl:bg-surface"
    >
      <div
        aria-hidden="true"
        className="hidden gap-4 px-5 py-3 text-sm font-medium text-muted xl:grid xl:grid-cols-(--request-columns)"
      >
        {headings.map((heading) => (
          <span key={heading}>{heading}</span>
        ))}
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:block">
        {requests.map((request) => (
          <RequestItem
            key={request.id}
            request={request}
            role={role}
            locale={locale}
            labels={labels}
          />
        ))}
      </ul>
    </div>
  );
}
