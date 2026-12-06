export type TicketStatus = "VALID" | "USED" | "CANCELLED" | "NO_SHOW";

/** TicketSerializer (apps/ticketing). */
export interface CheckInTicket {
  id: string;
  ticket_number: string;
  booking_reference: string;
  origin: string;
  destination: string;
  departure_datetime: string;
  /** Wall-clock time in the departure city, with its offset. Display this. */
  departure_local: string;
  timezone: string; // IANA zone of the departure city
  operator_name: string;
  vehicle: string;
  passenger_name: string;
  seat_number: string;
  amount: string;
  currency: string;
  payment_status: string;
  status: TicketStatus;
  qr_token: string;
  issued_at: string;
  used_at: string | null;
}

/** Response of POST /tickets/validate/. */
export interface CheckInResult {
  result: string;
  ticket: CheckInTicket;
}

/** OperatorSerializer subset — the operators an agent may act for. */
export interface AgentOperator {
  id: string;
  display_name: string;
  legal_name: string;
  operator_type: "COMPANY" | "INDIVIDUAL";
  country: string;
  status: string;
}
/** GET /agent/trips/ row: a departure the agent boards, with boarding counts. */
export interface AgentTrip {
  id: string;
  operator: string;
  operator_name: string;
  route_label: string;
  vehicle_registration: string;
  driver_name: string | null;
  departure_datetime: string;
  departure_local: string;
  timezone: string;
  status: "PUBLISHED" | "COMPLETED";
  total_seats: number;
  seats_booked: number;
  tickets_total: number; // tickets not cancelled
  tickets_boarded: number;
}
