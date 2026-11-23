import { apiFetchAll, apiFetchPage, type Page } from "@/lib/pagination";
import type { EarningsByCurrency, Payout, PayoutStatus } from "@/features/finance/types";


/** GET /operator/earnings/ — per-currency earnings roll-up for the operator. */
export function getEarnings(signal?: AbortSignal): Promise<EarningsByCurrency[]> {
  return apiFetchAll<EarningsByCurrency>("/operator/earnings/", { signal });
}

export interface PayoutFilters {
  status?: PayoutStatus;
}

/** GET /operator/payouts/ — the operator's payout history (first page), optionally filtered by status. */
export function listPayouts(filters: PayoutFilters = {}, signal?: AbortSignal): Promise<Page<Payout>> {
  const params = new URLSearchParams();
  if (filters.status) params.set("status", filters.status);
  const qs = params.toString();
  return apiFetchPage<Payout>(`/operator/payouts/${qs ? `?${qs}` : ""}`, { signal });
}
/** Next page of listPayouts (pass the previous page's `next`). */
export function listPayoutsNext(next: string, signal?: AbortSignal): Promise<Page<Payout>> {
  return apiFetchPage<Payout>(next, { signal });
}
