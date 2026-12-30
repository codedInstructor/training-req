import "server-only";
import { kuwaitDate } from "./dates";
import type { Department } from "./departments";
import type { Currency, Price } from "./money";
import { getPhotoLinks } from "./photoData";
import type {
  Decision,
  NewRequest,
  RequestStatus,
  TrainingRequest,
  UpdateResult,
} from "./requests";
import { getSupabase } from "./supabase";

const table = "training_requests";
const timeoutMs = 10_000;

type Row = {
  id: number;
  user_id: string;
  employee_name: string;
  department: Department;
  training: string;
  start_date: string;
  reason: string;
  provider: string | null;
  price: number | null;
  currency: Currency | null;
  status: RequestStatus;
  submitted_at: string;
  decision_note: string | null;
};

function toRequest(row: Row, photos: Map<string, string>): TrainingRequest {
  return {
    id: String(row.id),
    employee: row.employee_name,
    photo: photos.get(row.user_id) ?? null,
    department: row.department,
    training: row.training,
    reason: row.reason,
    provider: row.provider ?? "",
    startsOn: row.start_date,
    price: row.price !== null && row.currency ? { amount: row.price, currency: row.currency } : null,
    submittedOn: kuwaitDate(row.submitted_at),
    status: row.status,
    decisionNote: row.decision_note ?? "",
  };
}

/**
 * The requests this user may see, newest first: a manager gets all of them, an employee only their own.
 * The database decides this. Returns null if the database does not answer.
 */
export async function getSubmittedRequests(): Promise<TrainingRequest[] | null> {
  const supabase = await getSupabase();
  const [{ data, error }, photos] = await Promise.all([
    supabase
      .from(table)
      .select(
        "id, user_id, employee_name, department, training, start_date, reason, provider, price, currency, status, submitted_at, decision_note",
      )
      .order("submitted_at", { ascending: false })
      .abortSignal(AbortSignal.timeout(timeoutMs))
      .overrideTypes<Row[], { merge: false }>(),
    getPhotoLinks(),
  ]);

  if (error) {
    console.error("Could not load requests:", error.message);
    return null;
  }
  return data.map((row) => toRequest(row, photos));
}

/** Saves a request. The database adds the user's name and department, the time and the pending status. Returns false if it was not saved. */
export async function insertRequest(
  request: NewRequest,
  exchangedPrice: Price | null,
): Promise<boolean> {
  const supabase = await getSupabase();
  const { error } = await supabase
    .from(table)
    .insert({
      training: request.training,
      start_date: request.startsOn,
      reason: request.reason,
      provider: request.provider || null,
      price: request.price?.amount ?? null,
      currency: request.price?.currency ?? null,
      exchanged_price: exchangedPrice?.amount ?? null,
    })
    .abortSignal(AbortSignal.timeout(timeoutMs));

  if (error) console.error("Could not save the request:", error.message);
  return !error;
}

type Change = { status: Decision; decision_note: string | null } | { status: "withdrawn" };

/** Changes a pending request. The database checks that this user may do it. */
async function updatePendingRequest(id: string, change: Change): Promise<UpdateResult> {
  const supabase = await getSupabase();
  const { data, error } = await supabase
    .from(table)
    .update(change)
    .eq("id", id)
    .eq("status", "pending")
    .select("id")
    .abortSignal(AbortSignal.timeout(timeoutMs));

  if (error) {
    console.error("Could not update the request:", error.message);
    return "failed";
  }
  return data.length > 0 ? "saved" : "changed";
}

/** Marks the employee's own request as withdrawn. It stays in the database. */
export function withdraw(id: string): Promise<UpdateResult> {
  return updatePendingRequest(id, { status: "withdrawn" });
}

/** Saves the manager's decision. */
export function decide(id: string, decision: Decision, note: string): Promise<UpdateResult> {
  return updatePendingRequest(id, { status: decision, decision_note: note || null });
}
