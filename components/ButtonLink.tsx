import Link from "next/link";
import type { ComponentProps } from "react";
import { buttonStyles } from "@/lib/buttonStyles";

type Props = ComponentProps<typeof Link> & { variant?: keyof typeof buttonStyles };

/** A link that looks like a button. */
export function ButtonLink({ variant = "primary", className = "", ...props }: Props) {
  return <Link className={`${buttonStyles[variant]} ${className}`} {...props} />;
}
