import type { Department } from "./departments";
import type { Price } from "./money";

export const requestStatuses = ["pending", "approved", "rejected", "withdrawn"] as const;

export type RequestStatus = (typeof requestStatuses)[number];

export type TrainingRequest = {
  id: string;
  employee: string;
  /** Link to the employee's photo, or null if there is none. */
  photo: string | null;
  department: Department;
  training: string;
  reason: string;
  /** Empty when the employee has no specific provider. */
  provider: string;
  startsOn: string;
  /** Null when the employee did not give a price. */
  price: Price | null;
  submittedOn: string;
  status: RequestStatus;
  /** What the manager wrote with the decision. Empty when there is no note. */
  decisionNote: string;
};

/** What the employee fills in. The database adds the rest, with the name and department from their profile. */
export type NewRequest = Pick<
  TrainingRequest,
  "training" | "reason" | "provider" | "startsOn" | "price"
>;

export type Decision = Extract<RequestStatus, "approved" | "rejected">;

/** "changed" means someone else already decided on or withdrew the request. */
export type UpdateResult = "saved" | "changed" | "failed";

export const maxNoteLength = 500;

export function isDecision(value: unknown): value is Decision {
  return value === "approved" || value === "rejected";
}
