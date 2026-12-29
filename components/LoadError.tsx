"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import type { Dictionary } from "@/lib/dictionaries/en";
import { Button } from "./Button";

/** Tells people that saved requests are missing from the list, and lets them try again. */
export function LoadError({ labels }: { labels: Dictionary["loadError"] }) {
  const router = useRouter();
  const [isLoading, startTransition] = useTransition();

  return (
    <div
      role="alert"
      className="mt-8 flex flex-col gap-3 rounded-lg bg-rejected-soft p-4 text-rejected sm:flex-row sm:items-center sm:justify-between"
    >
      <p>{labels.message}</p>
      <Button
        variant="secondary"
        disabled={isLoading}
        className="shrink-0"
        onClick={() => startTransition(() => router.refresh())}
      >
        {labels.retry}
      </Button>
    </div>
  );
}
