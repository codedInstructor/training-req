import Link from "next/link";
import type { ReactNode } from "react";
import { PageHeading } from "./PageHeading";

type Props = {
  title: string;
  intro: string;
  /** Leads to the other screen: from sign in to sign up, or back. */
  other: { text: string; link: string; href: string };
  children: ReactNode;
};

/** Layout shared by the sign-in and sign-up screens. */
export function AuthScreen({ title, intro, other, children }: Props) {
  return (
    <main className="mx-auto w-full max-w-lg px-4 py-8 sm:px-6 sm:py-12">
      <PageHeading title={title} intro={intro} />
      {children}
      <p className="mt-4 flex flex-wrap items-center gap-x-2">
        {other.text}
        <Link
          href={other.href}
          className="inline-flex min-h-11 items-center font-medium text-brand underline underline-offset-4"
        >
          {other.link}
        </Link>
      </p>
    </main>
  );
}
