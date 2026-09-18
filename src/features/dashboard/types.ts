// Shape of GET /api/v1/operator/dashboard/ (aggregates only).

/** Amounts keyed by ISO currency code, as decimal strings, e.g. { USD: "1240.00" }. */
export type MoneyByCurrency = Record<string, string>;

export interface PayoutBucket {
  count: number;
  by_currency: MoneyByCurrency;
}

export interface OperatorDashboard {
  today: {
    bookings: number;
    seats_sold: number;
    revenue_net_by_currency: MoneyByCurrency;
  };
  upcoming_trips: number;
  totals: {
    confirmed_bookings: number;
    gross_by_currency: MoneyByCurrency;
    net_by_currency: MoneyByCurrency;
    commission_by_currency: MoneyByCurrency;
    cancellations: number;
  };
  seats_upcoming: {
    sold: number;
    capacity: number;
  };
  payouts: {
    success: PayoutBucket;
    pending: PayoutBucket;
    failed: PayoutBucket;
  };
}