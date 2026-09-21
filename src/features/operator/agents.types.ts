export type AgentMembershipStatus = "ACTIVE" | "REVOKED";

export interface AgentMembership {
  id: string;
  agent_name: string;
  agent_phone: string;
  status: AgentMembershipStatus;
  created_at: string;
}