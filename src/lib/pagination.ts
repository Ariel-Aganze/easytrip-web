// DRF pagination helpers. List endpoints return
//   { count, next, previous, results }   (paginated, 20 per page by default)
// or a bare array (small unpaginated lists). These helpers accept both.

import { apiFetch } from "@/lib/api-client";
import { env } from "@/config/env";

export interface Paginated<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

/** One page of a list, plus the cursor for the next one. */
export interface Page<T> {
  items: T[];
  count: number;
  next: string | null; // API-relative path for apiFetchPage, or null at the end
}

type ListResponse<T> = T[] | Paginated<T>;
type Opts = { signal?: AbortSignal; auth?: boolean };

/** DRF's `next` is an absolute URL; apiFetch wants a path relative to the API base. */
function toApiPath(next: string | null): string | null {
  if (!next) return null;
  try {
    const url = new URL(next);
    const base = new URL(env.apiUrl).pathname.replace(/\/+$/, "");
    const path = url.pathname.startsWith(base) ? url.pathname.slice(base.length) : url.pathname;
    return `${path}${url.search}`;
  } catch {
    return null;
  }
}

function toPage<T>(data: ListResponse<T>): Page<T> {
  if (Array.isArray(data)) return { items: data, count: data.length, next: null };
  return { items: data.results, count: data.count, next: toApiPath(data.next) };
}

/** Fetch a single page (for "Load more" lists). Pass a `Page.next` to continue. */
export function apiFetchPage<T>(path: string, opts: Opts = {}): Promise<Page<T>> {
  return apiFetch<ListResponse<T>>(path, opts).then(toPage);
}

/** Fetch every page (for dropdowns and reference data). Capped as a safety net. */
export async function apiFetchAll<T>(path: string, opts: Opts = {}, maxItems = 1000): Promise<T[]> {
  const items: T[] = [];
  let next: string | null = path;
  while (next && items.length < maxItems) {
    const page: Page<T> = await apiFetchPage<T>(next, opts);
    items.push(...page.items);
    next = page.next;
  }
  return items;
}
