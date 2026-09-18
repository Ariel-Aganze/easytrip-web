import { apiFetch } from "@/lib/api-client";
import type { EarningsByCurrency, Payout, PayoutStatus } from "@/features/finance/types";

interface Paginated<T> { count: number; next: string | null; previous: string | null; results: T[] }
function toArray<T>(d: T[] | Paginated<T>): T[] { return Array.isArray(d) ? d : d.results; }

/** GET /operator/earnings/ — per-currency earnings roll-up for the operator. */
export function getEarnings(signal?: AbortSignal): Promise<EarningsByCurrency[]> {
  return apiFetch<EarningsByCurrency[] | Paginated<EarningsByCurrency>>("/operator/earnings/", { signal }).then(toArray);
}

export interface PayoutFilters {
  status?: PayoutStatus;
}

/** GET /operator/payouts/ — the operator's payout history (paginated), optionally filtered by status. */
export function listPayouts(filters: PayoutFilters = {}, signal?: AbortSignal): Promise<Payout[]> {
  const params = new URLSearchParams();
  if (filters.status) params.set("status", filters.status);
  const qs = params.toString();
  return apiFetch<Payout[] | Paginated<Payout>>(`/operator/payouts/${qs ? `?${qs}` : ""}`, { signal }).then(toArray);
}