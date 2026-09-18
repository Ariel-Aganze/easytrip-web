import { apiFetch } from "@/lib/api-client";
import type { CreateRouteInput, Route } from "@/features/routing/types";

interface Paginated<T> { count: number; next: string | null; previous: string | null; results: T[] }
function toArray<T>(d: T[] | Paginated<T>): T[] { return Array.isArray(d) ? d : d.results; }

/** GET /routing/routes/ — the operator's routes (paginated). */
export function listRoutes(signal?: AbortSignal): Promise<Route[]> {
  return apiFetch<Route[] | Paginated<Route>>("/routing/routes/", { signal }).then(toArray);
}

export function createRoute(input: CreateRouteInput): Promise<Route> {
  return apiFetch<Route>("/routing/routes/", { method: "POST", body: input });
}