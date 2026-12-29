/** Today on this device, as YYYY-MM-DD. */
export function todayIso(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

/** True for a normal YYYY-MM-DD date that is not in the past. */
export function isTodayOrLater(isoDate: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(isoDate) && isoDate >= todayIso();
}

/** The date in Kuwait, as YYYY-MM-DD, for a moment such as "2026-12-14T06:30:00Z". */
export function kuwaitDate(moment: string): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kuwait" }).format(new Date(moment));
}

/** The 24-hour time in Kuwait, such as "09:30", for a moment such as "2026-12-14T06:30:00Z". */
export function kuwaitTime(moment: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kuwait",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(moment));
}
