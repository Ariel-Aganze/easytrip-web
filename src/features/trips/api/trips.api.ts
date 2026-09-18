import { apiFetch } from "@/lib/api-client";
import type { CreateTripInput, Trip } from "@/features/trips/types";

interface Paginated<T> { count: number; next: string | null; previous: string | null; results: T[] }
function toArray<T>(d: T[] | Paginated<T>): T[] { return Array.isArray(d) ? d : d.results; }

/** GET /operator/trips/ — the operator's trips (paginated). */
export function listTrips(signal?: AbortSignal): Promise<Trip[]> {
  return apiFetch<Trip[] | Paginated<Trip>>("/operator/trips/", { signal }).then(toArray);
}

export function createTrip(input: CreateTripInput): Promise<Trip> {
  return apiFetch<Trip>("/operator/trips/", { method: "POST", body: input });
}

export function publishTrip(id: string): Promise<Trip> {
  return apiFetch<Trip>(`/operator/trips/${id}/publish/`, { method: "POST" });
}

export function unpublishTrip(id: string): Promise<Trip> {
  return apiFetch<Trip>(`/operator/trips/${id}/unpublish/`, { method: "POST" });
}

export function cancelTrip(id: string): Promise<Trip> {
  return apiFetch<Trip>(`/operator/trips/${id}/cancel/`, { method: "POST" });
}

export function deleteTrip(id: string): Promise<void> {
  return apiFetch<void>(`/operator/trips/${id}/`, { method: "DELETE" });
}