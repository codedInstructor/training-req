import type { Department } from "./departments";

export type Role = "employee" | "manager";

export type Profile = {
  name: string;
  email: string;
  department: Department;
  /** YYYY-MM-DD. */
  dateOfBirth: string;
  /** With the country code, such as "+96550000000". */
  phone: string;
};

export type SignInDetails = { email: string; password: string };
export type NewAccount = Profile & { password: string };

export type SignInResult = "signedIn" | "wrongDetails" | "unconfirmed" | "failed";
export type SignUpResult =
  | "signedIn"
  | "emailTaken"
  | "emailRefused"
  | "weakPassword"
  | "unconfirmed"
  | "failed";

export const phonePrefix = "+965";
export const minPasswordLength = 8;
/** Supabase cannot store a longer password. */
export const maxPasswordLength = 72;

/** Reads a Kuwait number such as "5000 0000", "+965 50000000" or "٥٠٠٠٠٠٠٠". Returns null if it is not valid. */
export function parsePhone(text: string): string | null {
  const digits = text
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
    .replace(/[\s-]/g, "")
    .replace(/^(\+|00)965/, "");
  return /^\d{8}$/.test(digits) ? `${phonePrefix}${digits}` : null;
}

/** Turns "+96550000000" into "+965 5000 0000". */
export function formatPhone(phone: string): string {
  return phone.replace(/^(\+965)(\d{4})(\d{4})$/, "$1 $2 $3");
}

export function isEmail(text: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text);
}

export function isPasswordLength(password: string): boolean {
  return (
    password.length >= minPasswordLength &&
    new TextEncoder().encode(password).length <= maxPasswordLength
  );
}
