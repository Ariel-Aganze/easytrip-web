export interface AdminRevenueByCurrency {
  currency: string; // ISO code
  gross: string; // total ticket sales
  commission: string; // platform commission earned
}

/** Platform-wide snapshot for the admin overview.
 * Every group is optional: the backend may not send all of them yet, and the
 * page renders defensively with zeros / an empty list rather than crashing. */
export interface AdminDashboard {
  operators?: {
    total?: number;
    pending?: number; // awaiting verification
    verified?: number;
    suspended?: number;
  };
  trips?: {
    published?: number;
    upcoming?: number;
  };
  bookings?: {
    today?: number;
    confirmed?: number;
  };
  revenue?: AdminRevenueByCurrency[];
}