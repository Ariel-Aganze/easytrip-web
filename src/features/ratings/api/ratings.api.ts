import { apiFetch } from "@/lib/api-client";
import { apiFetchPage, type Page } from "@/lib/pagination";
import type { RatingSummary, Review } from "@/features/ratings/types";


/** GET /operator/rating-summary/ — the operator's aggregate rating. */
export function getRatingSummary(signal?: AbortSignal): Promise<RatingSummary> {
  return apiFetch<RatingSummary>("/operator/rating-summary/", { signal });
}

export interface ReviewFilters {
  rating?: number; // 1..5
}

/** GET /operator/reviews/ — reviews about the operator (first page), optionally filtered by star rating. */
export function listReviews(filters: ReviewFilters = {}, signal?: AbortSignal): Promise<Page<Review>> {
  const params = new URLSearchParams();
  if (filters.rating) params.set("rating", String(filters.rating));
  const qs = params.toString();
  return apiFetchPage<Review>(`/operator/reviews/${qs ? `?${qs}` : ""}`, { signal });
}
/** Next page of listReviews (pass the previous page's `next`). */
export function listReviewsNext(next: string, signal?: AbortSignal): Promise<Page<Review>> {
  return apiFetchPage<Review>(next, { signal });
}
