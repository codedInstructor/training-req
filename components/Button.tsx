import type { ComponentProps } from "react";
import { buttonStyles } from "@/lib/buttonStyles";

type Props = ComponentProps<"button"> & { variant?: keyof typeof buttonStyles };

export function Button({ variant = "primary", type = "button", className = "", ...props }: Props) {
  return <button type={type} className={`${buttonStyles[variant]} ${className}`} {...props} />;
}
