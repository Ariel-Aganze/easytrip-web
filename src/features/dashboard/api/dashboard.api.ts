import { apiFetch } from "@/lib/api-client";
import type { OperatorDashboard } from "@/features/dashboard/types";

/** GET /operator/dashboard/ — the signed-in operator's aggregate metrics. */
export function getOperatorDashboard(signal?: AbortSignal): Promise<OperatorDashboard> {
  return apiFetch<OperatorDashboard>("/operator/dashboard/", { signal });
}