"use client";

import { useEffect } from "react";

const storageKey = "access_token";

/** Keeps a copy of the sign-in token in localStorage. Without a token, it removes the copy. */
export function TokenStorage({ token }: { token: string | null }) {
  useEffect(() => {
    if (token) localStorage.setItem(storageKey, token);
    else localStorage.removeItem(storageKey);
  }, [token]);

  return null;
}
