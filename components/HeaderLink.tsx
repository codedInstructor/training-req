import Link from "next/link";
import type { ReactNode } from "react";

export function HeaderLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 items-center gap-2 rounded-md px-3 font-medium hover:bg-white/10 focus-visible:outline-white"
    >
      {children}
    </Link>
  );
}
