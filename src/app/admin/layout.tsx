import type { Metadata } from "next";
import RequireAuth from "@/features/auth/RequireAuth";
import AdminShell from "@/features/admin/components/AdminShell";

export const metadata: Metadata = { title: "Admin portal — EASYTRIP" };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <RequireAuth roles={["ADMIN"]}>
      <AdminShell>{children}</AdminShell>
    </RequireAuth>
  );
}