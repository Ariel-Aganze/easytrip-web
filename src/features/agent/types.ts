export type TicketStatus = "VALID" | "USED" | "CANCELLED";

/** TicketSerializer (apps/ticketing). */
export interface CheckInTicket {
  id: string;
  ticket_number: string;
  booking_reference: string;
  origin: string;
  destination: string;
  departure_datetime: string;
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