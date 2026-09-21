import type { Metadata } from "next";
import RequireAuth from "@/features/auth/RequireAuth";
import AgentShell from "@/features/agent/components/AgentShell";

export const metadata: Metadata = { title: "Agent portal — EASYTRIP" };

export default function AgentLayout({ children }: { children: React.ReactNode }) {
  return (
    <RequireAuth roles={["AGENT"]}>
      <AgentShell>{children}</AgentShell>
    </RequireAuth>
  );
}