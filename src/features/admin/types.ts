export type MoneyByCurrency = Record<string, string>;

export interface AdminPayoutBucket {
  count: number;
  by_currency: MoneyByCurrency;
}

export interface AdminDashboard {
  operators: {
    total: number;
    pending: number;
    approved: number;
    suspended: number;
  };
  trips: {
    published_upcoming: number;
  };
  bookings: {
    confirmed: number;
    today: number;
  };
  finance: {
    gross_volume_by_currency: MoneyByCurrency;
    platform_commission_by_currency: MoneyByCurrency;
    operator_net_by_currency: MoneyByCurrency;
    refunds_by_currency: MoneyByCurrency;
  };
  payments: {
    success: number;
    failed: number;
  };
  payouts: {
    success: AdminPayoutBucket;
    pending: AdminPayoutBucket;
    failed: AdminPayoutBucket;
  };
}