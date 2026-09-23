// Fleet contract (see apps/fleet). Domain entities use UUID ids (strings).

export type VehicleStatus = "ACTIVE" | "INACTIVE" | "MAINTENANCE";
export type SeatSelectionMode = "FREE" | "AUTO";

export interface VehicleType {
  code: string;
  name: string;
}

export interface Vehicle {
  id: string;
  vehicle_type: string; // VehicleType code
  brand: string;
  model_name: string;
  registration_number: string;
  capacity: number;
  amenities: string[];
  seat_selection_mode: SeatSelectionMode;
  status: VehicleStatus;
  is_verified: boolean;
  seat_count: number;
  created_at: string;
}

export interface CreateVehicleInput {
  vehicle_type: string;
  brand: string;
  model_name: string;
  registration_number: string;
  capacity: number;
  amenities?: string[];
  seat_selection_mode?: SeatSelectionMode;
}

/** Fields updatable via PATCH /fleet/vehicles/{id}/ (all optional). */
export type UpdateVehicleInput = Partial<CreateVehicleInput>;

export interface Seat {
  id: string;
  number: string;
  row: number;
  column: number;
  seat_class: string;
  is_active: boolean;
}