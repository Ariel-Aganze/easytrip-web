import { apiFetch } from "@/lib/api-client";
import { apiFetchAll } from "@/lib/pagination";

export type DriverStatus = "ACTIVE" | "INACTIVE";

export interface Driver {
  id: string;
  full_name: string;
  phone_number: string;
  license_number: string;
  license_expiry: string | null; // YYYY-MM-DD
  license_valid: boolean;
  status: DriverStatus;
  notes: string;
  created_at: string;
}

export type DriverInput = Pick<
  Driver,
  "full_name" | "phone_number" | "license_number" | "status" | "notes"
> & { license_expiry: string | null };

/** GET /fleet/drivers/ — the operator's drivers (all pages). */
export function listDrivers(signal?: AbortSignal): Promise<Driver[]> {
  return apiFetchAll<Driver>("/fleet/drivers/", { signal });
}

export function createDriver(input: DriverInput): Promise<Driver> {
  return apiFetch<Driver>("/fleet/drivers/", { method: "POST", body: input });
}

export function updateDriver(id: string, input: Partial<DriverInput>): Promise<Driver> {
  return apiFetch<Driver>(`/fleet/drivers/${id}/`, { method: "PATCH", body: input });
}

export function deleteDriver(id: string): Promise<void> {
  return apiFetch<void>(`/fleet/drivers/${id}/`, { method: "DELETE" });
}
