import { apiFetch } from "@/lib/api-client";
import { apiFetchAll } from "@/lib/pagination";
import type {
  CreateVehicleInput,
  Seat,
  UpdateVehicleInput,
  Vehicle,
  VehicleType,
} from "@/features/fleet/types";

/** GET /fleet/vehicle-types/ — public, unpaginated list of vehicle types. */
export function listVehicleTypes(signal?: AbortSignal): Promise<VehicleType[]> {
  return apiFetchAll<VehicleType>("/fleet/vehicle-types/", {
    auth: false,
    signal,
  });
}

/** GET /fleet/vehicles/ — the operator's vehicles (paginated). */
export function listVehicles(signal?: AbortSignal): Promise<Vehicle[]> {
  return apiFetchAll<Vehicle>("/fleet/vehicles/", { signal });
}

/** POST /fleet/vehicles/ — register a vehicle. */
export function createVehicle(input: CreateVehicleInput): Promise<Vehicle> {
  return apiFetch<Vehicle>("/fleet/vehicles/", { method: "POST", body: input });
}

/** PATCH /fleet/vehicles/{id}/ — update a vehicle (partial). */
export function updateVehicle(id: string, input: UpdateVehicleInput): Promise<Vehicle> {
  return apiFetch<Vehicle>(`/fleet/vehicles/${id}/`, { method: "PATCH", body: input });
}

/** DELETE /fleet/vehicles/{id}/ */
export function deleteVehicle(id: string): Promise<void> {
  return apiFetch<void>(`/fleet/vehicles/${id}/`, { method: "DELETE" });
}

/** GET /fleet/vehicles/{id}/seats/ — the vehicle's seat map (used by the editor). */
export function listSeats(vehicleId: string, signal?: AbortSignal): Promise<Seat[]> {
  return apiFetch<Seat[]>(`/fleet/vehicles/${vehicleId}/seats/`, { signal });
}

/** POST /fleet/vehicles/{id}/seats/ — replace the seat map from a grid layout. */
export function saveSeatLayout(vehicleId: string, layout: (string | null)[][]): Promise<Seat[]> {
  return apiFetch<Seat[]>(`/fleet/vehicles/${vehicleId}/seats/`, {
    method: "POST",
    body: { layout },
  });
}