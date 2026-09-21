import { apiFetch } from "@/lib/api-client";
import type { AgentMembership } from "@/features/operator/agents.types";

interface Paginated<T> { count: number; next: string | null; previous: string | null; results: T[] }
function toArray<T>(d: T[] | Paginated<T>): T[] { return Array.isArray(d) ? d : d.results; }

/** GET /operator/agents/ — the operator's agents. */
export function listAgents(signal?: AbortSignal): Promise<AgentMembership[]> {
  return apiFetch<AgentMembership[] | Paginated<AgentMembership>>("/operator/agents/", { signal }).then(toArray);
}

/** POST /operator/agents/ — add an agent by phone number (they must already be registered). */
export function addAgent(phoneNumber: string): Promise<AgentMembership> {
  return apiFetch<AgentMembership>("/operator/agents/", {
    method: "POST",
    body: { phone_number: phoneNumber },
  });
}

/** POST /operator/agents/{id}/revoke/ — revoke an agent. */
export function revokeAgent(id: string): Promise<AgentMembership> {
  return apiFetch<AgentMembership>(`/operator/agents/${id}/revoke/`, { method: "POST" });
}