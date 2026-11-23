import { apiFetch } from "@/lib/api-client";
import { apiFetchAll } from "@/lib/pagination";
import type { CreateTripInput, Trip } from "@/features/trips/types";


/** GET /operator/trips/ — the operator's trips (paginated). */
export function listTrips(signal?: AbortSignal): Promise<Trip[]> {
  return apiFetchAll<Trip>("/operator/trips/", { signal });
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
/** PATCH /operator/trips/{id}/ — edit a DRAFT trip (route, vehicle, driver, times, price). */
export function updateTrip(id: string, input: Partial<CreateTripInput>): Promise<Trip> {
  return apiFetch<Trip>(`/operator/trips/${id}/`, { method: "PATCH", body: input });
}

/** POST /operator/trips/{id}/assign-driver/ — also works on PUBLISHED trips. */
export function assignDriver(id: string, driver: string | null): Promise<Trip> {
  return apiFetch<Trip>(`/operator/trips/${id}/assign-driver/`, { method: "POST", body: { driver } });
}
