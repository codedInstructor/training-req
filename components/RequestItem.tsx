import { formatDate, formatPrice } from "@/lib/format";
import type { Locale } from "@/lib/i18n";
import type { Role } from "@/lib/profile";
import type { TrainingRequest } from "@/lib/requests";
import { Avatar } from "./Avatar";
import { RequestActions } from "./RequestActions";
import { RequestField } from "./RequestField";
import type { RequestLabels } from "./RequestList";
import { StatusBadge } from "./StatusBadge";

type Props = { request: TrainingRequest; role: Role; locale: Locale; labels: RequestLabels };

/** A card on small screens, a table-like row on wide screens. */
export function RequestItem({ request, role, locale, labels }: Props) {
  const { fields, departments, status } = labels;

  // <bdi> keeps typed text readable when its language differs from the screen's.
  return (
    <li className="flex flex-col gap-4 rounded-lg border border-line bg-surface p-4 xl:rounded-none xl:border-0 xl:border-t xl:px-5">
      <dl className="grid grid-cols-2 gap-4 xl:grid-cols-(--request-columns) xl:items-center">
        <RequestField label={fields.employee} className="col-span-2 xl:col-span-1">
          <span className="flex items-center gap-3">
            <Avatar name={request.employee} photo={request.photo} size="medium" />
            <span className="min-w-0">
              <span className="block font-medium">
                <bdi>{request.employee}</bdi>
              </span>
              <span className="block text-sm text-muted">{departments[request.department]}</span>
            </span>
          </span>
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
        {request.decisionNote && (
          <div className="col-span-full rounded-md bg-canvas p-3">
            <dt className="text-sm text-muted">{fields.note}</dt>
            <dd className="wrap-anywhere whitespace-pre-line">
              <bdi>{request.decisionNote}</bdi>
            </dd>
          </div>
        )}
      </dl>
      {request.status === "pending" && (
        <RequestActions request={request} role={role} labels={labels.requestActions} />
      )}
    </li>
  );
}
