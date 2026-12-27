import type { RequestStatus } from "@/lib/requests";

export type FilterValue = RequestStatus | "all";
export type FilterOption = { value: FilterValue; label: string; count: number };

type Props = {
  label: string;
  options: FilterOption[];
  selected: FilterValue;
  onSelect: (value: FilterValue) => void;
};

export function StatusFilter({ label, options, selected, onSelect }: Props) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => {
        const isSelected = option.value === selected;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect(option.value)}
            className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md border px-4 font-medium ${
              isSelected
                ? "border-brand bg-brand text-white"
                : "border-line bg-surface text-ink hover:border-brand"
            }`}
          >
            {option.label}
            <span className={`tabular-nums ${isSelected ? "text-white/85" : "text-muted"}`}>
              {option.count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
