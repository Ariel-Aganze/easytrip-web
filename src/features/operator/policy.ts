import { apiFetch } from "@/lib/api-client";

export interface PolicyTier {
  min_hours_before: number;
  refund_percentage: string; // "0.00".."100.00"
}

export interface CancellationPolicy {
  id?: string;
  is_default: boolean; // true = the platform policy applies (no own policy)
  name: string | null;
  tiers: PolicyTier[]; // sorted, most hours first
}

export function getCancellationPolicy(signal?: AbortSignal): Promise<CancellationPolicy> {
  return apiFetch<CancellationPolicy>("/operator/cancellation-policy/", { signal });
}

export function saveCancellationPolicy(input: { name: string; tiers: PolicyTier[] }): Promise<CancellationPolicy> {
  return apiFetch<CancellationPolicy>("/operator/cancellation-policy/", { method: "PUT", body: input });
}

export function resetCancellationPolicy(): Promise<void> {
  return apiFetch<void>("/operator/cancellation-policy/", { method: "DELETE" });
}
