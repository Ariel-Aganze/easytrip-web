import { apiFetch } from "@/lib/api-client";
import type { Booking, BookingStatus } from "@/features/bookings/types";

interface Paginated<T> { count: number; next: string | null; previous: string | null; results: T[] }
function toArray<T>(d: T[] | Paginated<T>): T[] { return Array.isArray(d) ? d : d.results; }

export interface BookingFilters {
  trip?: string;
  status?: BookingStatus;
}

/** GET /operator/bookings/ — every booking across the operator's trips (paginated), optionally filtered. */
export function listBookings(filters: BookingFilters = {}, signal?: AbortSignal): Promise<Booking[]> {
  const params = new URLSearchParams();
  if (filters.trip) params.set("trip", filters.trip);
  if (filters.status) params.set("status", filters.status);
  const qs = params.toString();
  return apiFetch<Booking[] | Paginated<Booking>>(`/operator/bookings/${qs ? `?${qs}` : ""}`, { signal }).then(toArray);
}

/** GET /operator/trips/{id}/bookings/ — the manifest for one trip. */
export function listTripBookings(tripId: string, signal?: AbortSignal): Promise<Booking[]> {
  return apiFetch<Booking[] | Paginated<Booking>>(`/operator/trips/${tripId}/bookings/`, { signal }).then(toArray);
}