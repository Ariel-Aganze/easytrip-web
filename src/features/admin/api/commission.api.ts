import { apiFetch } from "@/lib/api-client";
import { apiFetchAll } from "@/lib/pagination";
import type { CommissionPreview, CommissionRule, CommissionRuleInput } from "@/features/admin/commission.types";


/** GET /admin/commission-rules/ — all commission rules. */
export function listCommissionRules(signal?: AbortSignal): Promise<CommissionRule[]> {
  return apiFetchAll<CommissionRule>("/admin/commission-rules/", { signal });
}

/** POST /admin/commission-rules/ — create a rule. */
export function createCommissionRule(input: CommissionRuleInput): Promise<CommissionRule> {
  return apiFetch<CommissionRule>("/admin/commission-rules/", { method: "POST", body: input });
}

/** PATCH /admin/commission-rules/{id}/ — update a rule. */
export function updateCommissionRule(id: string, input: CommissionRuleInput): Promise<CommissionRule> {
  return apiFetch<CommissionRule>(`/admin/commission-rules/${id}/`, { method: "PATCH", body: input });
}

/** DELETE /admin/commission-rules/{id}/ */
export function deleteCommissionRule(id: string): Promise<void> {
  return apiFetch<void>(`/admin/commission-rules/${id}/`, { method: "DELETE" });
}

/** GET /admin/commission-rules/preview/?trip=<id> — the commission split for one trip. */
export function previewCommission(tripId: string, signal?: AbortSignal): Promise<CommissionPreview> {
  return apiFetch<CommissionPreview>(`/admin/commission-rules/preview/?trip=${encodeURIComponent(tripId)}`, { signal });
}