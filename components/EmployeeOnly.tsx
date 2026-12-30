import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { getRole } from "@/lib/profileData";

type Props = { homeHref: string; children: ReactNode };

/** Sends managers to the homepage, because only employees submit requests. */
export async function EmployeeOnly({ homeHref, children }: Props) {
  if ((await getRole()) === "manager") redirect(homeHref);
  return children;
}
