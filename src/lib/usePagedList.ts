"use client";

import type { Page } from "@/lib/pagination";
import { useLoader } from "@/lib/useLoader";

/** useLoader for a paginated list, plus helpers for "Load more" and row updates. */
export function usePagedList<T>(key: string, load: (signal: AbortSignal) => Promise<Page<T>>) {
  const list = useLoader<Page<T>>(key, load);
  return {
    ...list,
    items: list.data?.items ?? [],
    next: list.data?.next ?? null,
    count: list.data?.count ?? 0,
    append: (page: Page<T>) =>
      list.setData((current) => ({ ...page, items: [...current.items, ...page.items] })),
    replace: (match: (row: T) => boolean, row: T) =>
      list.setData((current) => ({ ...current, items: current.items.map((r) => (match(r) ? row : r)) })),
  };
}
