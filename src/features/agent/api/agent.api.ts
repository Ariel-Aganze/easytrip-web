import { apiFetch } from "@/lib/api-client";
import type { AgentOperator, CheckInResult } from "@/features/agent/types";

interface Paginated<T> { count: number; next: string | null; previous: string | null; results: T[] }
function toArray<T>(d: T[] | Paginated<T>): T[] { return Array.isArray(d) ? d : d.results; }

/** GET /agent/operators/ — operators this agent may check in passengers for. */
export function getMyOperators(signal?: AbortSignal): Promise<AgentOperator[]> {
  return apiFetch<AgentOperator[] | Paginated<AgentOperator>>("/agent/operators/", { signal }).then(toArray);
}

/** POST /tickets/validate/ — validate a ticket's QR token (marks it USED). */
export function validateTicket(qrToken: string): Promise<CheckInResult> {
  return apiFetch<CheckInResult>("/tickets/validate/", {
    method: "POST",
    body: { qr_token: qrToken },
  });
}