"use client";

import { useMemo, useSyncExternalStore } from "react";
import { todayIso } from "./dates";
import { isDepartment } from "./departments";
import { isPrice } from "./money";
import type { TrainingRequest } from "./requests";

// Until there is a database, submitted requests are kept in this browser only.
const storageKey = "training-requests";
const listeners = new Set<() => void>();

export type NewRequest = Pick<
  TrainingRequest,
  "employee" | "department" | "training" | "reason" | "provider" | "startsOn" | "price"
>;

// Requests saved by an older version of the form have no start date or price.
type StoredRequest = Omit<TrainingRequest, "startsOn" | "price"> &
  Partial<Pick<TrainingRequest, "startsOn" | "price">>;

function isDate(value: unknown): value is string {
  return typeof value === "string" && !Number.isNaN(Date.parse(value));
}

function isRequest(value: unknown): value is StoredRequest {
  if (typeof value !== "object" || value === null) return false;
  const item = value as Record<string, unknown>;
  const texts = [item.id, item.employee, item.training, item.reason, item.provider];
  return (
    texts.every((text) => typeof text === "string") &&
    isDepartment(item.department) &&
    isDate(item.submittedOn) &&
    (!item.startsOn || isDate(item.startsOn)) &&
    (!item.price || isPrice(item.price)) &&
    (item.status === "pending" || item.status === "approved" || item.status === "rejected")
  );
}

function parse(stored: string): TrainingRequest[] {
  try {
    const items: unknown = JSON.parse(stored);
    if (!Array.isArray(items)) return [];
    return items.filter(isRequest).map((item) => ({
      ...item,
      startsOn: item.startsOn ?? "",
      price: item.price ?? null,
    }));
  } catch {
    return [];
  }
}

function read(): string {
  try {
    return localStorage.getItem(storageKey) ?? "[]";
  } catch {
    return "[]";
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

/** Saves a request as pending. Returns false if the browser refuses to store it. */
export function saveRequest(request: NewRequest): boolean {
  const saved: TrainingRequest = {
    ...request,
    id: `new-${Date.now()}`,
    submittedOn: todayIso(),
    status: "pending",
  };
  try {
    localStorage.setItem(storageKey, JSON.stringify([saved, ...parse(read())]));
  } catch {
    return false;
  }
  listeners.forEach((listener) => listener());
  return true;
}

export function useSubmittedRequests(): TrainingRequest[] {
  const stored = useSyncExternalStore(subscribe, read, () => "[]");
  return useMemo(() => parse(stored), [stored]);
}
