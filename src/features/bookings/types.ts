    /** A booking's own lifecycle (independent of payment — see the brief's payment/payout duality). */
export type BookingStatus = "PENDING" | "CONFIRMED" | "CANCELLED" | "EXPIRED";

/** The customer payment state for a booking. */
export type PaymentStatus = "PENDING" | "SUCCESS" | "FAILED" | "REFUNDED";

export interface Booking {
  id: string;
  reference: string; // e.g. BK-000182
  trip: string; // Trip id
  passenger_name: string;
  passenger_phone: string;
  seat_number: string | null;
  amount: string;
  currency: string; // ISO code
  status: BookingStatus;
  payment_status: PaymentStatus;
  ticket_number: string | null;
  created_at: string;
  // A booking can hold several passengers: passenger_name / seat_number /
  // ticket_number above are comma-joined summaries; this is the full list.
  quantity: number;
  passengers: BookingPassenger[];
  trip_label: string; // e.g. "Goma → Kigali"
  departure_datetime: string;
  /** Wall-clock time in the departure city, with its offset. Display this. */
  departure_local: string;
  timezone: string; // IANA zone of the departure city
  commission_amount: string;
  operator_amount: string;
  confirmed_at: string | null;
  cancelled_at: string | null;
}

export interface BookingPassenger {
  full_name: string;
  phone: string;
  seat_number: string;
  ticket_number: string | null;
  ticket_status: "VALID" | "USED" | "CANCELLED" | "NO_SHOW" | null;
}