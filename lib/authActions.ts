"use server";

import { isBirthDate } from "./dates";
import { isDepartment } from "./departments";
import { erasePhoto } from "./photoData";
import {
  isEmail,
  isPasswordLength,
  parsePhone,
  type NewAccount,
  type SignInDetails,
  type SignInResult,
  type SignUpResult,
} from "./profile";
import { getSupabase } from "./supabase";

/** Creates the account and signs the user in. The database creates the profile at the same time. */
export async function signUp(account: NewAccount): Promise<SignUpResult> {
  // Anyone can call this directly, so check the data again.
  const { name, email, password, department, dateOfBirth, phone } = account;
  const texts = [name, email, password, dateOfBirth, phone];
  if (!texts.every((text) => typeof text === "string")) return "failed";
  const parsedPhone = parsePhone(phone);
  if (!name.trim() || name.length > 100 || !isEmail(email) || !isPasswordLength(password)) return "failed";
  if (!isDepartment(department) || !isBirthDate(dateOfBirth) || !parsedPhone) return "failed";

  const supabase = await getSupabase();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { name: name.trim(), department, date_of_birth: dateOfBirth, phone: parsedPhone },
    },
  });

  if (error) {
    if (error.code === "user_already_exists" || error.code === "email_exists") return "emailTaken";
    if (error.code === "email_address_invalid") return "emailRefused";
    if (error.code === "weak_password") return "weakPassword";
    console.error("Could not sign up:", error.message);
    return "failed";
  }
  // Happens only while "Confirm email" is switched on in Supabase.
  return data.session ? "signedIn" : "unconfirmed";
}

export async function signIn({ email, password }: SignInDetails): Promise<SignInResult> {
  if (typeof email !== "string" || typeof password !== "string") return "failed";

  const supabase = await getSupabase();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (!error) return "signedIn";
  if (error.code === "invalid_credentials") return "wrongDetails";
  if (error.code === "email_not_confirmed") return "unconfirmed";
  console.error("Could not sign in:", error.message);
  return "failed";
}

/** Logs out on this device only. */
export async function logOut(): Promise<boolean> {
  const supabase = await getSupabase();
  const { error } = await supabase.auth.signOut({ scope: "local" });
  if (error) console.error("Could not log out:", error.message);
  return !error;
}

/** Deletes the signed-in user's account, profile, photo, requests and registrations. */
export async function deleteAccount(): Promise<boolean> {
  const supabase = await getSupabase();
  // First, because nobody can remove the photo once the account is gone.
  if (!(await erasePhoto())) return false;
  const { error } = await supabase.rpc("delete_own_account");
  if (error) {
    console.error("Could not delete the account:", error.message);
    return false;
  }
  // The account is gone, so this only clears the cookies.
  await supabase.auth.signOut({ scope: "local" });
  return true;
}
