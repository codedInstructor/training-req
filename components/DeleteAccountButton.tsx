"use client";

import { useState } from "react";
import { deleteAccount } from "@/lib/authActions";
import type { Dictionary } from "@/lib/dictionaries/en";
import { Button } from "./Button";
import { Dialog } from "./Dialog";
import { DialogCloseButton } from "./DialogCloseButton";
import { FormError } from "./FormError";

type Props = { signInHref: string; labels: Dictionary["profile"] };

/** Asks the user to confirm, then deletes their account. */
export function DeleteAccountButton({ signInHref, labels }: Props) {
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);

  async function handleDelete() {
    setFailed(false);
    setSaving(true);
    if (await deleteAccount().catch(() => false)) {
      // Load the page again, so nothing from this user stays in memory.
      window.location.replace(signInHref);
      return;
    }
    setSaving(false);
    setFailed(true);
  }

  return (
    <>
      <Button
        variant="danger"
        onClick={() => {
          setFailed(false);
          setOpen(true);
        }}
      >
        {labels.deleteAccount}
      </Button>
      {open && (
        <Dialog title={labels.deleteTitle} onClose={() => setOpen(false)}>
          <div className="mt-4 grid gap-6">
            <p>{labels.deleteWarning}</p>
            <FormError message={failed ? labels.deleteError : undefined} />
            <div className="flex flex-col gap-3">
              {/* First, so a quick Enter keeps the account. */}
              <DialogCloseButton variant="secondary" disabled={saving}>
                {labels.deleteCancel}
              </DialogCloseButton>
              <Button variant="danger" disabled={saving} onClick={handleDelete}>
                {saving ? labels.deleting : labels.deleteConfirm}
              </Button>
            </div>
          </div>
        </Dialog>
      )}
    </>
  );
}
