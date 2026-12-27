"use client";

import { useState } from "react";
import type { Dictionary } from "@/lib/dictionaries/en";
import type { RequestView } from "./RequestItem";
import { RequestList } from "./RequestList";
import { StatusFilter, type FilterOption, type FilterValue } from "./StatusFilter";

const filterValues: FilterValue[] = ["all", "pending", "approved", "rejected"];

type Props = {
  requests: RequestView[];
  labels: {
    empty: string;
    filter: Dictionary["filter"];
    status: Dictionary["status"];
    fields: Dictionary["fields"];
  };
};

export function RequestsBoard({ requests, labels }: Props) {
  const [selected, setSelected] = useState<FilterValue>("all");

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
      <StatusFilter
        label={labels.filter.label}
        options={options}
        selected={selected}
        onSelect={setSelected}
      />
      {visible.length > 0 ? (
        <RequestList requests={visible} fields={labels.fields} statusLabels={labels.status} />
      ) : (
        <p className="rounded-lg border border-line bg-surface p-8 text-center text-muted">
          {labels.empty}
        </p>
      )}
    </div>
  );
}
