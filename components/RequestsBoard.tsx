"use client";

import { useState } from "react";
import type { Dictionary } from "@/lib/dictionaries/en";
import type { Locale } from "@/lib/i18n";
import type { RequestStatus, TrainingRequest } from "@/lib/requests";
import { useSubmittedRequests } from "@/lib/submittedRequests";
import { RequestList, type RequestLabels } from "./RequestList";
import { StatusPieChart } from "./StatusPieChart";
import { StatusFilter, type FilterOption, type FilterValue } from "./StatusFilter";

const statuses: RequestStatus[] = ["pending", "approved", "rejected"];
const filterValues: FilterValue[] = ["all", ...statuses];

type Props = {
  locale: Locale;
  sampleRequests: TrainingRequest[];
  labels: RequestLabels & {
    chartTitle: string;
    empty: string;
    filter: Dictionary["filter"];
  };
};

export function RequestsBoard({ locale, sampleRequests, labels }: Props) {
  const [selected, setSelected] = useState<FilterValue>("all");
  const submittedRequests = useSubmittedRequests();

  const requests = [...submittedRequests, ...sampleRequests].sort((a, b) =>
    b.submittedOn.localeCompare(a.submittedOn),
  );

  const withStatus = (value: FilterValue) =>
    value === "all" ? requests : requests.filter((request) => request.status === value);

  const options: FilterOption[] = filterValues.map((value) => ({
    value,
    label: value === "all" ? labels.filter.all : labels.status[value],
    count: withStatus(value).length,
  }));

  const visible = withStatus(selected);

  return (
    <div className="mt-8 grid gap-6">
      <StatusPieChart
        title={labels.chartTitle}
        items={statuses.map((status) => ({
          status,
          label: labels.status[status],
          count: withStatus(status).length,
        }))}
      />
      <StatusFilter
        label={labels.filter.label}
        options={options}
        selected={selected}
        onSelect={setSelected}
      />
      {visible.length > 0 ? (
        <RequestList requests={visible} locale={locale} labels={labels} />
      ) : (
        <p className="rounded-lg border border-line bg-surface p-8 text-center text-muted">
          {labels.empty}
        </p>
      )}
    </div>
  );
}
