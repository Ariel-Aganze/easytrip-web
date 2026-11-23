import { apiFetch } from "@/lib/api-client";
import { apiFetchAll } from "@/lib/pagination";
import type { AgentMembership } from "@/features/operator/agents.types";


/** GET /operator/agents/ — the operator's agents. */
export function listAgents(signal?: AbortSignal): Promise<AgentMembership[]> {
  return apiFetchAll<AgentMembership>("/operator/agents/", { signal });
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