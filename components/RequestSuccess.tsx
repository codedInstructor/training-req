import { useEffect, useRef } from "react";
import type { Dictionary } from "@/lib/dictionaries/en";
import { Button } from "./Button";
import { ButtonLink } from "./ButtonLink";

type Props = {
  homeHref: string;
  labels: Dictionary["success"];
  onSubmitAnother: () => void;
};

export function RequestSuccess({ homeHref, labels, onSubmitAnother }: Props) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  // The form is gone, so move focus here for keyboard and screen reader users.
  useEffect(() => headingRef.current?.focus(), []);

  return (
    <section className="mt-8 rounded-lg border border-line bg-surface p-4 sm:p-8">
      <h2 ref={headingRef} tabIndex={-1} className="text-xl font-semibold text-approved outline-none">
        {labels.title}
      </h2>
      <p className="mt-2">{labels.message}</p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href={homeHref}>{labels.viewAll}</ButtonLink>
        <Button variant="secondary" onClick={onSubmitAnother}>
          {labels.another}
        </Button>
      </div>
    </section>
  );
}
