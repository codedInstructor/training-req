"use client";

import { useState } from "react";
import { logOut } from "@/lib/authActions";
import type { Dictionary } from "@/lib/dictionaries/en";
import { Button } from "./Button";
import { FormError } from "./FormError";

type Props = { signInHref: string; labels: Dictionary["profile"] };

export function LogOutButton({ signInHref, labels }: Props) {
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);

  async function handleClick() {
    setFailed(false);
    setSaving(true);
    if (await logOut().catch(() => false)) {
      // Load the page again, so nothing from this user stays in memory.
      window.location.replace(signInHref);
      return;
    }
    setSaving(false);
    setFailed(true);
  }

  return (
    <>
      <Button variant="secondary" disabled={saving} onClick={handleClick}>
        {saving ? labels.loggingOut : labels.logOut}
      </Button>
      <FormError message={failed ? labels.logOutError : undefined} />
    </>
  );
}
