import type { RequestStatus } from "@/lib/requests";

const styles: Record<RequestStatus, string> = {
  pending: "bg-pending-soft text-pending",
  approved: "bg-approved-soft text-approved",
  rejected: "bg-rejected-soft text-rejected",
  withdrawn: "bg-withdrawn-soft text-withdrawn",
};

type Props = { status: RequestStatus; label: string };

export function StatusBadge({ status, label }: Props) {
  return (
    <span
      className={`inline-block rounded-md px-2.5 py-1 text-sm font-medium whitespace-nowrap ${styles[status]}`}
    >
      {label}
    </span>
  );
}
