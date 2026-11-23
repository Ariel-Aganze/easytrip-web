import { apiFetch } from "@/lib/api-client";
import { apiFetchAll } from "@/lib/pagination";
import type { CreateRouteInput, Route } from "@/features/routing/types";


/** GET /routing/routes/ — the operator's routes (paginated). */
export function listRoutes(signal?: AbortSignal): Promise<Route[]> {
  return apiFetchAll<Route>("/routing/routes/", { signal });
}

export function createRoute(input: CreateRouteInput): Promise<Route> {
  return apiFetch<Route>("/routing/routes/", { method: "POST", body: input });
}