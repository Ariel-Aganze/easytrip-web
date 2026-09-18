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
}