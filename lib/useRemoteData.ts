"use client";

import { useEffect, useState } from "react";

const timeoutMs = 10_000;

/** Loads data from another service. `load` must stay the same function between renders. */
export function useRemoteData<T>(load: (signal: AbortSignal) => Promise<T>) {
  const [data, setData] = useState<T | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), timeoutMs);
    let ignore = false;

    load(controller.signal)
      .then((result) => {
        if (!ignore) setData(result);
      })
      .catch(() => {
        if (!ignore) setFailed(true);
      })
      .finally(() => clearTimeout(timeout));

    return () => {
      ignore = true;
      clearTimeout(timeout);
      controller.abort();
    };
  }, [load, attempt]);

  function retry() {
    setFailed(false);
    setAttempt((count) => count + 1);
  }

  return { data, failed, retry };
}
