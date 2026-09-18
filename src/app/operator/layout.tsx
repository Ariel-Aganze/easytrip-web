import type { Metadata } from "next";
import RequireAuth from "@/features/auth/RequireAuth";
import OperatorShell from "@/features/operator/components/OperatorShell";

export const metadata: Metadata = { title: "Operator portal — EASYTRIP" };

export default function OperatorLayout({ children }: { children: React.ReactNode }) {
  return (
    <RequireAuth roles={["OPERATOR"]}>
      <OperatorShell>{children}</OperatorShell>
    </RequireAuth>
  );
}