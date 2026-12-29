"use client";

import type { ComponentProps } from "react";
import { Button } from "./Button";

/** Closes the dialog it is in. The browser then moves focus back to where it was. */
export function DialogCloseButton(props: Omit<ComponentProps<typeof Button>, "onClick">) {
  return <Button {...props} onClick={(event) => event.currentTarget.closest("dialog")?.close()} />;
}
