import { apiFetch } from "@/lib/api-client";
import type { RatingSummary, Review } from "@/features/ratings/types";

interface Paginated<T> { count: number; next: string | null; previous: string | null; results: T[] }
function toArray<T>(d: T[] | Paginated<T>): T[] { return Array.isArray(d) ? d : d.results; }

/** GET /operator/rating-summary/ — the operator's aggregate rating. */
export function getRatingSummary(signal?: AbortSignal): Promise<RatingSummary> {
  return apiFetch<RatingSummary>("/operator/rating-summary/", { signal });
}

export interface ReviewFilters {
  rating?: number; // 1..5
}

/** GET /operator/reviews/ — reviews about the operator (paginated), optionally filtered by star rating. */
export function listReviews(filters: ReviewFilters = {}, signal?: AbortSignal): Promise<Review[]> {
  const params = new URLSearchParams();
  if (filters.rating) params.set("rating", String(filters.rating));
  const qs = params.toString();
  return apiFetch<Review[] | Paginated<Review>>(`/operator/reviews/${qs ? `?${qs}` : ""}`, { signal }).then(toArray);
}