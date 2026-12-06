import { apiFetch } from "@/lib/api-client";
import { apiFetchAll } from "@/lib/pagination";
import type { AgentOperator, AgentTrip, CheckInResult } from "@/features/agent/types";


/** GET /agent/operators/ — operators this agent may check in passengers for. */
export function getMyOperators(signal?: AbortSignal): Promise<AgentOperator[]> {
  return apiFetchAll<AgentOperator>("/agent/operators/", { signal });
}

/** POST /tickets/validate/ — validate a ticket's QR token (marks it USED). */
export function validateTicket(qrToken: string): Promise<CheckInResult> {
  return apiFetch<CheckInResult>("/tickets/validate/", {
    method: "POST",
    body: { qr_token: qrToken },
  });
}
/** GET /agent/trips/?date=YYYY-MM-DD — that day's departures (departure-city date). */
export function listAgentTrips(day: string, signal?: AbortSignal): Promise<AgentTrip[]> {
  return apiFetch<AgentTrip[]>("/agent/trips/?date=" + encodeURIComponent(day), { signal });
}
