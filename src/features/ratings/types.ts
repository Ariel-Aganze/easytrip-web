/** A single passenger review of the operator (brief §24: punctuality + service criteria). */
export interface Review {
  id: string;
  rating: number; // overall, 1..5
  punctuality: number | null; // 1..5
  service: number | null; // 1..5
  vehicle: number | null; // 1..5
  comment: string | null;
  passenger_name: string; // may be a first name or initial
  trip_label: string | null; // convenience label, e.g. "Goma → Kigali"
  created_at: string;
}

/** The operator's aggregate rating (feeds search ranking — brief §24). */
export interface RatingSummary {
  average: string; // e.g. "4.7"
  count: number;
  punctuality: string | null;
  service: string | null;
  vehicle: string | null;
  distribution: Record<string, number>; // star → count, e.g. { "5": 12, "4": 3 }
}