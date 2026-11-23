import { apiFetch } from "@/lib/api-client";
import { apiFetchAll } from "@/lib/pagination";
import type { AdminOperator, AdminOperatorDocument, AdminOperatorStatus } from "@/features/admin/operators.types";


export interface OperatorFilters {
  status?: AdminOperatorStatus;
}

/** GET /admin/operators/ — all operators (paginated), optionally filtered by status. */
export function listAdminOperators(filters: OperatorFilters = {}, signal?: AbortSignal): Promise<AdminOperator[]> {
  const params = new URLSearchParams();
  if (filters.status) params.set("status", filters.status);
  const qs = params.toString();
  return apiFetchAll<AdminOperator>(
    `/admin/operators/${qs ? `?${qs}` : ""}`,
    { signal },
  );
}

/** GET /admin/operators/{id}/ — full profile with nested documents + payout_accounts. */
export function getAdminOperator(id: string, signal?: AbortSignal): Promise<AdminOperator> {
  return apiFetch<AdminOperator>(`/admin/operators/${id}/`, { signal });
}

/** POST /admin/operators/{id}/approve/ — verify/approve the operator. */
export function approveOperator(id: string): Promise<AdminOperator> {
  return apiFetch<AdminOperator>(`/admin/operators/${id}/approve/`, { method: "POST" });
}

/** POST /admin/operators/{id}/reject/ — reject with a reviewer note. */
export function rejectOperator(id: string, reason: string): Promise<AdminOperator> {
  return apiFetch<AdminOperator>(`/admin/operators/${id}/reject/`, {
    method: "POST",
    body: { reason, rejection_reason: reason },
  });
}

/** POST /admin/operators/{id}/suspend/ — suspend an approved operator. */
export function suspendOperator(id: string): Promise<AdminOperator> {
  return apiFetch<AdminOperator>(`/admin/operators/${id}/suspend/`, { method: "POST" });
}

/** POST /admin/operators/{id}/reactivate/ — reactivate a suspended operator. */
export function reactivateOperator(id: string): Promise<AdminOperator> {
  return apiFetch<AdminOperator>(`/admin/operators/${id}/reactivate/`, { method: "POST" });
}
/** POST /admin/operators/{id}/documents/{doc}/approve/ */
export function approveDocument(operatorId: string, docId: string): Promise<AdminOperatorDocument> {
  return apiFetch<AdminOperatorDocument>(`/admin/operators/${operatorId}/documents/${docId}/approve/`, {
    method: "POST",
  });
}

/** POST /admin/operators/{id}/documents/{doc}/reject/ — a note is required. */
export function rejectDocument(operatorId: string, docId: string, note: string): Promise<AdminOperatorDocument> {
  return apiFetch<AdminOperatorDocument>(`/admin/operators/${operatorId}/documents/${docId}/reject/`, {
    method: "POST",
    body: { note },
  });
}
