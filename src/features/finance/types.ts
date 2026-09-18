/** Operator payout lifecycle (independent of the customer payment — brief §15). */
export type PayoutStatus = "PENDING" | "PROCESSING" | "PAID" | "FAILED";

/** Earnings rolled up per currency (an operator running cross-border trips mixes currencies). */
export interface EarningsByCurrency {
  currency: string; // ISO code
  gross: string; // total ticket value collected
  commission: string; // platform commission
  net: string; // operator earnings (gross − commission)
  paid_out: string; // already settled to the operator
  pending: string; // net still owed
}

/** A single operator payout (the money owed on one confirmed booking). */
export interface Payout {
  id: string;
  reference: string;
  booking_reference: string | null;
  gross: string; // ticket price
  commission: string; // platform commission on this booking
  amount: string; // net paid/owed to the operator
  currency: string; // ISO code
  status: PayoutStatus;
  destination: string | null; // masked payout account, e.g. "MTN •••• 1234"
  created_at: string;
  paid_at: string | null;
}