"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/I18nProvider";

// Sample data — this screen is wired to the backend dashboard endpoint in the
// next step. Values are placeholders and clearly badged as "Sample data".
const VERIFIED = false;
const chart = [4, 7, 3, 9, 6, 11, 8];
const upcoming = [
  { route: "Goma → Kigali", when: "18/09 · 14:30", vehicle: "Coaster · RB 123 A", sold: 24, cap: 30 },
  { route: "Kigali → Kampala", when: "19/09 · 08:00", vehicle: "Bus VIP · RAC 220 D", sold: 12, cap: 33 },
  { route: "Goma → Bukavu", when: "20/09 · 16:15", vehicle: "Noah · GB 44 K", sold: 8, cap: 14 },
];
const recent = [
  { name: "A. Mukamana", route: "Goma → Kigali", amount: "$18.00", status: "paid" as const },
  { name: "J. Okello", route: "Kigali → Kampala", amount: "$22.00", status: "paid" as const },
  { name: "P. Ilunga", route: "Goma → Bukavu", amount: "$9.00", status: "pending" as const },
];

const statusStyles: Record<"paid" | "pending" | "refunded", string> = {
  paid: "bg-primary-fixed/60 text-on-primary-fixed-variant",
  pending: "bg-secondary-fixed text-on-secondary-fixed",
  refunded: "bg-error/10 text-error",
};

export default function OperatorOverviewPage() {
  const { t } = useI18n();
  const o = t.operator.overview;
  const chartMax = Math.max(...chart);

  const stats = [
    { icon: "event_seat", label: o.seatsSold, value: "128", note: o.thisWeek },
    { icon: "payments", label: o.netRevenue, value: "$1,240", note: o.thisWeek },
    { icon: "route", label: o.upcomingTrips, value: "6", note: "" },
    { icon: "star", label: o.avgRating, value: "4.7", note: "" },
  ];

  const statusLabel: Record<"paid" | "pending" | "refunded", string> = {
    paid: o.statusPaid,
    pending: o.statusPending,
    refunded: o.statusRefunded,
  };

  return (
    <div className="mx-auto max-w-6xl">
      {/* Verification banner */}
      {!VERIFIED && (
        <div className="mb-6 flex items-start gap-3 rounded-2xl border border-secondary-container/50 bg-secondary-fixed/60 px-4 py-3.5">
          <span className="material-symbols-outlined mt-0.5 text-[22px] text-on-secondary-fixed">
            verified_user
          </span>
          <div>
            <p className="font-title-lg text-[15px] text-on-secondary-fixed">{t.operator.verifyTitle}</p>
            <p className="mt-0.5 font-body-sm text-body-sm text-on-secondary-fixed-variant">
              {t.operator.verifyText}
            </p>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-headline-md text-headline-md tracking-tight text-on-surface">
              {o.title}
            </h1>
            <span className="rounded-full border border-outline-variant/50 bg-surface px-2.5 py-0.5 font-label-sm text-label-sm text-on-surface-variant">
              {t.operator.sampleBadge}
            </span>
          </div>
          <p className="mt-1 font-body-md text-body-md text-on-surface-variant">{o.subtitle}</p>
        </div>
        <Link
          href="/operator/trips"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 font-label-lg text-label-lg text-on-primary shadow-sm transition-colors hover:bg-primary-container"
        >
          <span className="material-symbols-outlined text-[20px]">add</span>
          {o.publishTrip}
        </Link>
      </div>

      {/* Stat tiles */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-outline-variant/40 bg-surface p-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-container text-primary">
              <span className="material-symbols-outlined text-[22px]">{s.icon}</span>
            </span>
            <p className="mt-4 font-label-sm text-label-sm text-on-surface-variant">{s.label}</p>
            <p className="mt-0.5 font-display-xl text-[28px] font-bold tracking-tight text-on-surface">
              {s.value}
            </p>
            {s.note && (
              <p className="mt-0.5 font-label-sm text-label-sm text-on-surface-variant">{s.note}</p>
            )}
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="mt-6 rounded-2xl border border-outline-variant/40 bg-surface p-5 md:p-6">
        <h2 className="font-title-lg text-title-lg text-on-surface">{o.chartTitle}</h2>
        <div className="mt-6 flex h-40 items-end justify-between gap-2 sm:gap-4">
          {chart.map((value, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-2">
              <div className="flex w-full flex-1 items-end">
                <div
                  className="w-full rounded-t-lg bg-primary/80 transition-all"
                  style={{ height: `${Math.round((value / chartMax) * 100)}%` }}
                />
              </div>
              <span className="font-label-sm text-label-sm text-on-surface-variant">{o.days[i]}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Lower grid */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Upcoming departures */}
        <div className="rounded-2xl border border-outline-variant/40 bg-surface p-5 md:p-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="font-title-lg text-title-lg text-on-surface">{o.upcomingTitle}</h2>
            <Link href="/operator/trips" className="font-label-md text-label-md text-primary hover:underline">
              {o.viewAll}
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-outline-variant/20">
            {upcoming.map((trip) => (
              <li key={trip.route + trip.when} className="flex flex-wrap items-center gap-3 py-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface-container text-primary">
                  <span className="material-symbols-outlined text-[20px]">directions_bus</span>
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-title-lg text-[15px] text-on-surface">{trip.route}</p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    {trip.when} · {trip.vehicle}
                  </p>
                </div>
                <div className="w-28 shrink-0">
                  <div className="flex items-center justify-between font-label-sm text-label-sm text-on-surface-variant">
                    <span>
                      {trip.sold}/{trip.cap}
                    </span>
                    <span>{o.seatsLabel}</span>
                  </div>
                  <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-surface-container">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${Math.round((trip.sold / trip.cap) * 100)}%` }}
                    />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-6">
          {/* Latest payout */}
          <div className="rounded-2xl border border-outline-variant/40 bg-surface p-5 md:p-6">
            <h2 className="font-title-lg text-title-lg text-on-surface">{o.payoutTitle}</h2>
            <div className="mt-4 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-fixed/60 font-title-lg text-[18px] font-bold text-on-primary-fixed">
                $
              </span>
              <div>
                <p className="font-display-xl text-[22px] font-bold text-on-surface">+ $18.00</p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {o.payoutTo} M-Pesa · BK-000182
                </p>
              </div>
            </div>
          </div>

          {/* Recent bookings */}
          <div className="rounded-2xl border border-outline-variant/40 bg-surface p-5 md:p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-title-lg text-title-lg text-on-surface">{o.recentTitle}</h2>
              <Link
                href="/operator/bookings"
                className="font-label-md text-label-md text-primary hover:underline"
              >
                {o.viewAll}
              </Link>
            </div>
            <ul className="mt-4 space-y-3">
              {recent.map((b) => (
                <li key={b.name + b.route} className="flex items-center gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-title-lg text-[15px] text-on-surface">{b.name}</p>
                    <p className="truncate font-body-sm text-body-sm text-on-surface-variant">{b.route}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-label-md text-label-md text-on-surface">{b.amount}</p>
                    <span
                      className={`mt-0.5 inline-block rounded-full px-2 py-0.5 font-label-sm text-label-sm ${statusStyles[b.status]}`}
                    >
                      {statusLabel[b.status]}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}