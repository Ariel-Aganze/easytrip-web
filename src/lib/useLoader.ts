"use client";

import { useEffect, useRef, useState } from "react";

export type LoadStatus = "loading" | "ready" | "error";

/**
 * Fetch data for a component. `key` identifies the request: when it changes
 * (e.g. a filter), the data is reloaded. Loading state is *derived* from
 * whether the latest request has settled, so nothing calls setState
 * synchronously inside an effect (react-hooks/set-state-in-effect).
 *
 *   const users = useLoader(`users?${qs}`, (signal) => listUsers(filters, signal));
 *   users.status  // "loading" | "ready" | "error"
 *   users.data    // last successful result (kept while reloading)
 *   users.reload() / users.setData(fn)
 */
export function useLoader<T>(key: string, load: (signal: AbortSignal) => Promise<T>) {
  const loadRef = useRef(load);
  useEffect(() => {
    loadRef.current = load; // always call the latest closure
  });

  const [nonce, setNonce] = useState(0);
  const requestKey = `${key}#${nonce}`;
  const [result, setResult] = useState<{ key: string; data?: T; error?: unknown }>({ key: "" });

  useEffect(() => {
    const controller = new AbortController();
    loadRef.current(controller.signal).then(
      (data) => setResult({ key: requestKey, data }),
      (error) => {
        if (!controller.signal.aborted) setResult((prev) => ({ ...prev, key: requestKey, error }));
      },
    );
    return () => controller.abort();
  }, [requestKey]);

  const settled = result.key === requestKey;
  const status: LoadStatus = !settled ? "loading" : result.error !== undefined ? "error" : "ready";

  return {
    status,
    data: result.data,
    error: settled ? result.error : undefined,
    reload: () => setNonce((n) => n + 1),
    setData: (update: (current: T) => T) =>
      setResult((prev) => (prev.data === undefined ? prev : { ...prev, data: update(prev.data) })),
  };
}
