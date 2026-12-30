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

/** True for a real YYYY-MM-DD date from 1900 until yesterday in Kuwait. */
export function isBirthDate(isoDate: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate) || isoDate < "1900-01-01") return false;
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== isoDate) return false;
  return isoDate < kuwaitDate(new Date().toISOString());
}
