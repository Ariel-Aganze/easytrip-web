export type TripStatus = "DRAFT" | "PUBLISHED" | "CANCELLED" | "COMPLETED";

export interface Trip {
  id: string;
  route: string; // Route id
  vehicle: string; // Vehicle id
  driver: string | null; // Driver id
  driver_name: string | null;
  departure_datetime: string;
  arrival_datetime: string | null;
  price: string;
  currency: string; // ISO code
  status: TripStatus;
  total_seats: number;
  seats_booked: number;
  seats_available: number;
  published_at: string | null;
  created_at: string;
}

export interface CreateTripInput {
  route: string;
  vehicle: string;
  driver?: string | null;
  departure_datetime: string; // ISO
  arrival_datetime?: string; // ISO
  price: string;
  currency: string;
}