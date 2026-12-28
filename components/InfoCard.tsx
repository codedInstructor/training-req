import type { ReactNode } from "react";

type Props = {
  failed: boolean;
  labels: { loading: string; error: string; retry: string };
  onRetry: () => void;
  /** Leave empty while the information is loading. */
  children?: ReactNode;
};

/** Small card under a form field for information that comes from another service. */
export function InfoCard({ failed, labels, onRetry, children }: Props) {
  return (
    <div role="status" className="rounded-md border border-line bg-canvas p-4">
      {children ? (
        children
      ) : failed ? (
        <div className="flex flex-wrap items-center justify-between gap-x-4">
          <p>{labels.error}</p>
          <button
            type="button"
            onClick={onRetry}
            className="min-h-11 cursor-pointer font-medium text-brand underline underline-offset-4"
          >
            {labels.retry}
          </button>
        </div>
      ) : (
        <p className="text-muted">{labels.loading}</p>
      )}
    </div>
  );
}
