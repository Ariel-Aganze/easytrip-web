import { apiFetchAll, apiFetchPage, type Page } from "@/lib/pagination";
import type { Booking, BookingStatus } from "@/features/bookings/types";

export interface BookingFilters {
  trip?: string;
  status?: BookingStatus;
}

/** GET /operator/bookings/ — every booking across the operator's trips (first page), optionally filtered. */
export function listBookings(filters: BookingFilters = {}, signal?: AbortSignal): Promise<Page<Booking>> {
  const params = new URLSearchParams();
  if (filters.trip) params.set("trip", filters.trip);
  if (filters.status) params.set("status", filters.status);
  const qs = params.toString();
  return apiFetchPage<Booking>(`/operator/bookings/${qs ? `?${qs}` : ""}`, { signal });
}

/** GET /operator/trips/{id}/bookings/ — the manifest for one trip. */
export function listTripBookings(tripId: string, signal?: AbortSignal): Promise<Booking[]> {
  return apiFetchAll<Booking>(`/operator/trips/${tripId}/bookings/`, { signal });
}
/** Next page of listBookings (pass the previous page's `next`). */
export function listBookingsNext(next: string, signal?: AbortSignal): Promise<Page<Booking>> {
  return apiFetchPage<Booking>(next, { signal });
}
