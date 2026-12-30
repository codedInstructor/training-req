"use server";

import { revalidatePath } from "next/cache";
import { insertRegistration } from "./courseData";
import type { RegistrationResult } from "./courses";
import { fetchKwdPerUsd } from "./exchangeRate";
import { convert, isPrice, roundPrice, type Price } from "./money";
import {
  isDecision,
  maxNoteLength,
  type Decision,
  type NewRequest,
  type UpdateResult,
} from "./requests";
import { decide, insertRequest, withdraw } from "./submittedRequests";

/** The price in the other currency, or null if the exchange rate does not load. */
async function getExchangedPrice(price: Price): Promise<Price | null> {
  try {
    return roundPrice(convert(price, await fetchKwdPerUsd(AbortSignal.timeout(5_000))));
  } catch {
    return null;
  }
}

function isRequestId(id: unknown): id is string {
  return typeof id === "string" && /^\d{1,18}$/.test(id);
}

/** Saves a request from the form. Returns false if it was not saved. */
export async function submitRequest(request: NewRequest): Promise<boolean> {
  // Anyone can call this directly, so check the data again. The database checks the rest.
  const { training, startsOn, reason, provider, price } = request;
  const texts = [training, startsOn, reason, provider];
  if (!texts.every((text) => typeof text === "string")) return false;
  if (price !== null && !isPrice(price)) return false;

  const saved = await insertRequest(request, price && (await getExchangedPrice(price)));
  if (saved) revalidatePath("/[lang]/(app)", "page");
  return saved;
}

/** Withdraws the employee's own pending request. */
export async function withdrawRequest(id: string): Promise<UpdateResult> {
  // Anyone can call this directly, so check the data again. The database checks who may do it.
  if (!isRequestId(id)) return "failed";

  const result = await withdraw(id);
  if (result !== "failed") revalidatePath("/[lang]/(app)", "page");
  return result;
}

/** Approves or rejects a pending request. Only a manager can do this. */
export async function decideRequest(
  id: string,
  decision: Decision,
  note: string,
): Promise<UpdateResult> {
  // Anyone can call this directly, so check the data again. The database checks who may do it.
  if (!isRequestId(id) || !isDecision(decision)) return "failed";
  if (typeof note !== "string" || note.trim().length > maxNoteLength) return "failed";

  const result = await decide(id, decision, note.trim());
  if (result !== "failed") revalidatePath("/[lang]/(app)", "page");
  return result;
}

/** Registers the signed-in user for a course. The database checks the seats and the start time. */
export async function registerForCourse(courseId: number): Promise<RegistrationResult> {
  // Anyone can call this directly, so check the data again. The database checks the rest.
  if (!Number.isSafeInteger(courseId)) return "failed";

  const result = await insertRegistration(courseId);
  // Show the new number of seats, also when someone else took the last one.
  if (result !== "failed") revalidatePath("/[lang]/(app)/courses", "page");
  return result;
}
