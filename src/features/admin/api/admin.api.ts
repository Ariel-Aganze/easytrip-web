import { apiFetch } from "@/lib/api-client";
import type { AdminDashboard } from "@/features/admin/types";

/** GET /admin/dashboard/ — platform-wide overview for administrators. */
export function getAdminDashboard(signal?: AbortSignal): Promise<AdminDashboard> {
  return apiFetch<AdminDashboard>("/admin/dashboard/", { signal });
}