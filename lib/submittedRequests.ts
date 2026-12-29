import "server-only";
import { connection } from "next/server";
import { kuwaitDate } from "./dates";
import type { Department } from "./departments";
import type { Currency, Price } from "./money";
import type { NewRequest, RequestStatus, TrainingRequest } from "./requests";
import { getSupabase } from "./supabase";

const table = "training_requests";
const timeoutMs = 10_000;

type Row = {
  id: number;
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
};

function toRequest(row: Row): TrainingRequest {
  return {
    id: String(row.id),
    employee: row.employee_name,
    department: row.department,
    training: row.training,
    reason: row.reason,
    provider: row.provider ?? "",
    startsOn: row.start_date,
    price: row.price !== null && row.currency ? { amount: row.price, currency: row.currency } : null,
    submittedOn: kuwaitDate(row.submitted_at),
    status: row.status,
  };
}

/** Every saved request, newest first. Returns null if the database does not answer. */
export async function getSubmittedRequests(): Promise<TrainingRequest[] | null> {
  // Load fresh requests for each visit, not once when the app is built.
  await connection();

  const { data, error } = await getSupabase()
    .from(table)
    .select(
      "id, employee_name, department, training, start_date, reason, provider, price, currency, status, submitted_at",
    )
    .order("submitted_at", { ascending: false })
    .abortSignal(AbortSignal.timeout(timeoutMs))
    .overrideTypes<Row[], { merge: false }>();

  if (error) {
    console.error("Could not load requests:", error.message);
    return null;
  }
  return data.map(toRequest);
}

/** Saves a request. The database sets it as pending and adds the time. Returns false if it was not saved. */
export async function insertRequest(
  request: NewRequest,
  exchangedPrice: Price | null,
): Promise<boolean> {
  const { error } = await getSupabase()
    .from(table)
    .insert({
      employee_name: request.employee,
      department: request.department,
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
