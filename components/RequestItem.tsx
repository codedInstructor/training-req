import { formatDate, formatPrice } from "@/lib/format";
import type { Locale } from "@/lib/i18n";
import type { TrainingRequest } from "@/lib/requests";
import { RequestField } from "./RequestField";
import type { RequestLabels } from "./RequestList";
import { StatusBadge } from "./StatusBadge";

type Props = { request: TrainingRequest; locale: Locale; labels: RequestLabels };

/** A card on small screens, a table-like row on wide screens. */
export function RequestItem({ request, locale, labels }: Props) {
  const { fields, departments, status } = labels;

  // <bdi> keeps typed text readable when its language differs from the screen's.
  return (
    <li className="rounded-lg border border-line bg-surface p-4 xl:rounded-none xl:border-0 xl:border-t xl:px-5">
      <dl className="grid grid-cols-2 gap-4 xl:grid-cols-(--request-columns) xl:items-center">
        <RequestField label={fields.employee} className="col-span-2 xl:col-span-1">
          <span className="block font-medium">
            <bdi>{request.employee}</bdi>
          </span>
          <span className="block text-sm text-muted">{departments[request.department]}</span>
        </RequestField>
        <RequestField label={fields.training} className="col-span-2 xl:col-span-1">
          <span className="block font-medium">
            <bdi>{request.training}</bdi>
          </span>
          <span className="block text-sm text-muted">
            <bdi>{request.provider || fields.noProvider}</bdi>
          </span>
        </RequestField>
        <RequestField label={fields.reason} className="col-span-2 xl:col-span-1">
          <bdi>{request.reason}</bdi>
        </RequestField>
        <RequestField label={fields.price}>
          <bdi>{request.price ? formatPrice(request.price, locale) : fields.noPrice}</bdi>
        </RequestField>
        <RequestField label={fields.starts}>
          {request.startsOn ? formatDate(request.startsOn, locale) : fields.noStartDate}
        </RequestField>
        <RequestField label={fields.submitted}>
          {formatDate(request.submittedOn, locale)}
        </RequestField>
        <RequestField label={fields.status}>
          <StatusBadge status={request.status} label={status[request.status]} />
        </RequestField>
      </dl>
    </li>
  );
}
