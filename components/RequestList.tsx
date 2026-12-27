import type { CSSProperties } from "react";
import type { Dictionary } from "@/lib/dictionaries/en";
import { RequestItem, type RequestView } from "./RequestItem";

// Shared by the header and every row, so the columns line up.
const columns = {
  "--request-columns": "1.3fr 1.9fr 0.9fr 0.9fr 0.8fr 0.9fr",
} as CSSProperties;

type Props = {
  requests: RequestView[];
  fields: Dictionary["fields"];
  statusLabels: Dictionary["status"];
};

export function RequestList({ requests, fields, statusLabels }: Props) {
  const headings = [
    fields.employee,
    fields.course,
    fields.submitted,
    fields.starts,
    fields.cost,
    fields.status,
  ];

  return (
    <div
      style={columns}
      className="lg:overflow-hidden lg:rounded-lg lg:border lg:border-line lg:bg-surface"
    >
      <div
        aria-hidden="true"
        className="hidden gap-4 px-5 py-3 text-sm font-medium text-muted lg:grid lg:grid-cols-(--request-columns)"
      >
        {headings.map((heading) => (
          <span key={heading}>{heading}</span>
        ))}
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:block">
        {requests.map((request) => (
          <RequestItem
            key={request.id}
            request={request}
            fields={fields}
            statusLabel={statusLabels[request.status]}
          />
        ))}
      </ul>
    </div>
  );
}
