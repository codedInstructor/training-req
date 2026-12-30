"use server";

import { revalidatePath } from "next/cache";
import { insertRegistration } from "./courseData";
import type { RegistrationResult } from "./courses";
import { fetchKwdPerUsd } from "./exchangeRate";
import { convert, isPrice, roundPrice, type Price } from "./money";
import type { NewRequest } from "./requests";
import { insertRequest } from "./submittedRequests";

/** The price in the other currency, or null if the exchange rate does not load. */
async function getExchangedPrice(price: Price): Promise<Price | null> {
  try {
    return roundPrice(convert(price, await fetchKwdPerUsd(AbortSignal.timeout(5_000))));
  } catch {
    return null;
  }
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

/** Registers the signed-in user for a course. The database checks the seats and the start time. */
export async function registerForCourse(courseId: number): Promise<RegistrationResult> {
  // Anyone can call this directly, so check the data again. The database checks the rest.
  if (!Number.isSafeInteger(courseId)) return "failed";

  const result = await insertRegistration(courseId);
  // Show the new number of seats, also when someone else took the last one.
  if (result !== "failed") revalidatePath("/[lang]/(app)/courses", "page");
  return result;
}
