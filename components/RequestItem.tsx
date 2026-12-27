import type { Dictionary } from "@/lib/dictionaries/en";
import type { RequestStatus } from "@/lib/requests";
import { RequestField } from "./RequestField";
import { StatusBadge } from "./StatusBadge";

export type RequestView = {
  id: string;
  employee: string;
  department: string;
  course: string;
  provider: string;
  submitted: string;
  starts: string;
  cost: string;
  status: RequestStatus;
};

type Props = {
  request: RequestView;
  fields: Dictionary["fields"];
  statusLabel: string;
};

/** A card on small screens, a table-like row on wide screens. */
export function RequestItem({ request, fields, statusLabel }: Props) {
  return (
    <li className="rounded-lg border border-line bg-surface p-4 lg:rounded-none lg:border-0 lg:border-t lg:px-5">
      <dl className="grid grid-cols-2 gap-4 lg:grid-cols-(--request-columns) lg:items-center">
        <RequestField label={fields.employee} className="col-span-2 lg:col-span-1">
          <span className="block font-medium">{request.employee}</span>
          <span className="block text-sm text-muted">{request.department}</span>
        </RequestField>
        <RequestField label={fields.course} className="col-span-2 lg:col-span-1">
          <span className="block font-medium">{request.course}</span>
          <span className="block text-sm text-muted">{request.provider}</span>
        </RequestField>
        <RequestField label={fields.submitted}>{request.submitted}</RequestField>
        <RequestField label={fields.starts}>{request.starts}</RequestField>
        <RequestField label={fields.cost}>
          <bdi className="tabular-nums">{request.cost}</bdi>
        </RequestField>
        <RequestField label={fields.status}>
          <StatusBadge status={request.status} label={statusLabel} />
        </RequestField>
      </dl>
    </li>
  );
}
