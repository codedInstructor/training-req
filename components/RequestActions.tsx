"use client";

import { useState } from "react";
import { decideRequest, withdrawRequest } from "@/lib/actions";
import type { Dictionary } from "@/lib/dictionaries/en";
import type { Role } from "@/lib/profile";
import type { TrainingRequest } from "@/lib/requests";
import { Button } from "./Button";
import { RequestActionDialog } from "./RequestActionDialog";

type Action = "approved" | "rejected" | "withdrawn";

const actionsFor: Record<Role, Action[]> = {
  manager: ["approved", "rejected"],
  employee: ["withdrawn"],
};

const variants = { approved: "primary", rejected: "danger", withdrawn: "secondary" } as const;

type Props = { request: TrainingRequest; role: Role; labels: Dictionary["requestActions"] };

/** What this user can do with a pending request: approve or reject it, or withdraw it. */
export function RequestActions({ request, role, labels }: Props) {
  const [action, setAction] = useState<Action | null>(null);

  return (
    <div className="mt-auto flex flex-wrap gap-3 xl:mt-0 xl:justify-end">
      {actionsFor[role].map((option) => (
        <Button
          key={option}
          variant={variants[option]}
          aria-label={`${labels[option].open}: ${request.training}`}
          className="flex-1 xl:flex-none"
          onClick={() => setAction(option)}
        >
          {labels[option].open}
        </Button>
      ))}
      {action && (
        <RequestActionDialog
          request={request}
          labels={{ ...labels[action], cancel: labels.cancel, errors: labels.errors }}
          noteLabel={action === "withdrawn" ? undefined : labels.note}
          variant={action === "approved" ? "primary" : "danger"}
          onConfirm={(note) =>
            action === "withdrawn"
              ? withdrawRequest(request.id)
              : decideRequest(request.id, action, note)
          }
          onClose={() => setAction(null)}
        />
      )}
    </div>
  );
}
