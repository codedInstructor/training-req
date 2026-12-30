"use client";

import { useState } from "react";
import { getPieSlices } from "@/lib/pie";
import type { RequestStatus } from "@/lib/requests";

const colors: Record<RequestStatus, { slice: string; number: string; key: string }> = {
  pending: { slice: "fill-chart-pending", number: "fill-ink", key: "bg-chart-pending" },
  approved: { slice: "fill-chart-approved", number: "fill-white", key: "bg-chart-approved" },
  rejected: { slice: "fill-chart-rejected", number: "fill-white", key: "bg-chart-rejected" },
  withdrawn: { slice: "fill-chart-withdrawn", number: "fill-white", key: "bg-chart-withdrawn" },
};

// Numbers do not fit on slices smaller than this. The list beside the pie always shows them.
const smallestLabelledShare = 0.08;

type Props = {
  title: string;
  items: { status: RequestStatus; label: string; count: number }[];
};

/** Shows how many requests have each status. */
export function StatusPieChart({ title, items }: Props) {
  const [active, setActive] = useState<RequestStatus | null>(null);
  const slices = getPieSlices(
    items.map((item) => item.count),
    100,
  );
  const fade = (status: RequestStatus) =>
    active && active !== status ? "opacity-40" : "opacity-100";

  return (
    <section className="rounded-lg border border-line bg-surface p-4 sm:p-6">
      <h2 className="text-lg font-semibold">{title}</h2>
      <div className="mt-4 flex items-center gap-4 sm:gap-10 lg:gap-16">
        {/* Hidden from screen readers, because the list below says the same thing. */}
        <svg viewBox="-102 -102 204 204" aria-hidden="true" className="w-2/5 max-w-36 shrink-0 sm:w-44 sm:max-w-none lg:w-56">
          {items.map(({ status, label, count }, index) => {
            const slice = slices[index];
            if (!slice) return null;
            return (
              <g
                key={status}
                onPointerEnter={() => setActive(status)}
                onPointerLeave={() => setActive(null)}
                className={`transition-opacity motion-reduce:transition-none ${fade(status)}`}
              >
                <title>{`${label}: ${count}`}</title>
                <path
                  d={slice.path}
                  strokeWidth={3}
                  strokeLinejoin="round"
                  className={`stroke-surface ${colors[status].slice}`}
                />
                {slice.share >= smallestLabelledShare && (
                  <text
                    x={slice.labelX}
                    y={slice.labelY}
                    textAnchor="middle"
                    dominantBaseline="central"
                    className={`text-[26px] font-semibold ${colors[status].number}`}
                  >
                    {count}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
        <ul className="grid min-w-0 flex-1 gap-1 md:grid-cols-2 md:gap-4 lg:grid-cols-4">
          {items.map(({ status, label, count }) => (
            <li
              key={status}
              onPointerEnter={() => setActive(status)}
              onPointerLeave={() => setActive(null)}
              className={`flex items-center gap-2.5 py-1 transition-opacity md:flex-wrap md:border-s md:border-line md:ps-4 motion-reduce:transition-none ${fade(status)}`}
            >
              <span aria-hidden="true" className={`size-3 shrink-0 rounded-xs ${colors[status].key}`} />
              <span>{label}</span>
              <span className="ms-auto ps-3 font-semibold tabular-nums md:ms-0 md:w-full md:ps-0 md:text-4xl">{count}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
