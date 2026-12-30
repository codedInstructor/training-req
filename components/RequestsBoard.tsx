"use client";

import { useState } from "react";
import type { Dictionary } from "@/lib/dictionaries/en";
import type { Locale } from "@/lib/i18n";
import type { Role } from "@/lib/profile";
import { requestStatuses, type TrainingRequest } from "@/lib/requests";
import { RequestList, type RequestLabels } from "./RequestList";
import { StatusPieChart } from "./StatusPieChart";
import { StatusFilter, type FilterOption, type FilterValue } from "./StatusFilter";

const filterValues: FilterValue[] = ["all", ...requestStatuses];

type Props = {
  locale: Locale;
  role: Role;
  requests: TrainingRequest[];
  labels: RequestLabels & {
    chartTitle: string;
    /** Shown when no request has the chosen status. */
    empty: string;
    /** Shown when there are no requests at all. */
    none: string;
    filter: Dictionary["filter"];
  };
};

export function RequestsBoard({ locale, role, requests, labels }: Props) {
  const [selected, setSelected] = useState<FilterValue>("all");

  const withStatus = (value: FilterValue) =>
    value === "all" ? requests : requests.filter((request) => request.status === value);

  const options: FilterOption[] = filterValues.map((value) => ({
    value,
    label: value === "all" ? labels.filter.all : labels.status[value],
    count: withStatus(value).length,
  }));

  const visible = withStatus(selected);

  if (requests.length === 0) {
    return (
      <p className="mt-8 rounded-lg border border-line bg-surface p-8 text-center text-muted">
        {labels.none}
      </p>
    );
  }

  return (
    <div className="mt-8 grid gap-6">
      <StatusPieChart
        title={labels.chartTitle}
        items={requestStatuses.map((status) => ({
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
        <RequestList requests={visible} role={role} locale={locale} labels={labels} />
      ) : (
        <p className="rounded-lg border border-line bg-surface p-8 text-center text-muted">
          {labels.empty}
        </p>
      )}
    </div>
  );
}
