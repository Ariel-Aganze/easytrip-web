"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { ApiError } from "@/lib/api-client";
import { getOperatorDashboard } from "@/features/dashboard/api/dashboard.api";
import type { MoneyByCurrency, OperatorDashboard } from "@/features/dashboard/types";

type State =
  | { status: "loading" }
  | { status: "ready"; data: OperatorDashboard }
  | { status: "setup" } // 404: the user is an operator but has no operator profile yet
  | { status: "error" };

function intlLocale(locale: string): string {
  return locale === "fr" ? "fr-FR" : "en-US";
}

function fmtInt(n: number, locale: string): string {
  return n.toLocaleString(intlLocale(locale));
}

function fmtMoney(map: MoneyByCurrency, locale: string): string {
  const entries = Object.entries(map).filter(([, v]) => Number(v) > 0);
  const l = intlLocale(locale);
  if (entries.length === 0) {
    return (0).toLocaleString(l, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  return entries
    .map(
      ([cur, amt]) =>
        `${Number(amt).toLocaleString(l, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${cur}`,
    )
    .join(" · ");
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-outline-variant/40 bg-surface p-5 md:p-6 ${className}`}>
      {children}
    </div>
  );
}

export default function OperatorOverviewPage() {
  const { t, locale } = useI18n();
  const o = t.operator.overview;
  const [state, setState] = useState<State>({ status: "loading" });
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    getOperatorDashboard(controller.signal)
      .then((data) => {
        if (active) setState({ status: "ready", data });
      })
      .catch((err) => {
        if (!active) return; // aborted on unmount / reload
        if (err instanceof ApiError && err.status === 404) setState({ status: "setup" });
        else setState({ status: "error" });
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [reloadKey]);

  const header = (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="font-headline-md text-headline-md tracking-tight text-on-surface">{o.title}</h1>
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
  );

  // ---- states -----------------------------------------------------------
  if (state.status === "loading") {
    return (
      <div className="mx-auto max-w-6xl">
        {header}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-32 animate-pulse rounded-2xl border border-outline-variant/40 bg-surface-container" />
          ))}
        </div>
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="h-48 animate-pulse rounded-2xl border border-outline-variant/40 bg-surface-container lg:col-span-2" />
          <div className="h-48 animate-pulse rounded-2xl border border-outline-variant/40 bg-surface-container" />
        </div>
      </div>
    );
  }

  if (state.status === "setup") {
    return (
      <div className="mx-auto max-w-6xl">
        {header}
        <Card className="mt-6 flex flex-col items-center justify-center py-16 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-surface-container text-primary">
            <span className="material-symbols-outlined text-[28px]">store</span>
          </span>
          <h2 className="mt-5 font-title-lg text-title-lg text-on-surface">{o.setupTitle}</h2>
          <p className="mt-1 max-w-sm font-body-md text-body-md text-on-surface-variant">{o.setupText}</p>
          <Link
            href="/operator/settings"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-label-lg text-label-lg text-on-primary transition-colors hover:bg-primary-container"
          >
            {o.setupCta}
          </Link>
        </Card>
      </div>
    );
  }

  if (state.status === "error") {
    return (
      <div className="mx-auto max-w-6xl">
        {header}
        <Card className="mt-6 flex flex-col items-center justify-center py-16 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-error/10 text-error">
            <span className="material-symbols-outlined text-[28px]">error</span>
          </span>
          <p className="mt-5 font-body-md text-body-md text-on-surface-variant">{o.loadError}</p>
          <button
            type="button"
            onClick={() => {
              setState({ status: "loading" });
              setReloadKey((k) => k + 1);
            }}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-outline-variant/60 px-5 py-2.5 font-label-lg text-label-lg text-on-surface transition-colors hover:border-primary hover:text-primary"
          >
            <span className="material-symbols-outlined text-[18px]">refresh</span>
            {o.retry}
          </button>
        </Card>
      </div>
    );
  }

  // ---- ready ------------------------------------------------------------
  const d = state.data;
  const fillPct =
    d.seats_upcoming.capacity > 0
      ? Math.round((d.seats_upcoming.sold / d.seats_upcoming.capacity) * 100)
      : 0;

  const tiles = [
    { icon: "event_seat", label: o.seatsSoldToday, value: fmtInt(d.today.seats_sold, locale) },
    { icon: "payments", label: o.netRevenueToday, value: fmtMoney(d.today.revenue_net_by_currency, locale) },
    { icon: "route", label: o.upcomingTrips, value: fmtInt(d.upcoming_trips, locale) },
    { icon: "confirmation_number", label: o.confirmedBookings, value: fmtInt(d.totals.confirmed_bookings, locale) },
  ];

  const totals = [
    { label: o.totalsGross, value: fmtMoney(d.totals.gross_by_currency, locale) },
    { label: o.totalsNet, value: fmtMoney(d.totals.net_by_currency, locale) },
    { label: o.totalsCommission, value: fmtMoney(d.totals.commission_by_currency, locale) },
    { label: o.totalsCancellations, value: fmtInt(d.totals.cancellations, locale) },
  ];

  return (
    <div className="mx-auto max-w-6xl">
      {header}

      {/* Stat tiles */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {tiles.map((s) => (
          <Card key={s.label}>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-container text-primary">
              <span className="material-symbols-outlined text-[22px]">{s.icon}</span>
            </span>
            <p className="mt-4 font-label-sm text-label-sm text-on-surface-variant">{s.label}</p>
            <p className="mt-0.5 font-display-xl text-[26px] font-bold tracking-tight text-on-surface">
              {s.value}
            </p>
          </Card>
        ))}
      </div>

      {/* Lower grid */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Seats on upcoming trips */}
        <Card className="lg:col-span-2">
          <h2 className="font-title-lg text-title-lg text-on-surface">{o.upcomingSeatsTitle}</h2>
          <div className="mt-5 flex items-end justify-between">
            <p className="font-display-xl text-[32px] font-bold tracking-tight text-on-surface">
              {fmtInt(d.seats_upcoming.sold, locale)}
              <span className="font-body-md text-body-md font-normal text-on-surface-variant">
                {" "}
                / {fmtInt(d.seats_upcoming.capacity, locale)} {o.seatsLabel}
              </span>
            </p>
            <span className="font-title-lg text-title-lg text-primary">{fillPct}% {o.seatsFilled}</span>
          </div>
          <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-surface-container">
            <div className="h-full rounded-full bg-primary" style={{ width: `${fillPct}%` }} />
          </div>

          {/* All-time totals */}
          <div className="mt-8 border-t border-outline-variant/20 pt-6">
            <h3 className="font-label-md text-label-md text-on-surface-variant">{o.totalsTitle}</h3>
            <div className="mt-3 grid grid-cols-2 gap-4">
              {totals.map((row) => (
                <div key={row.label}>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">{row.label}</p>
                  <p className="mt-0.5 font-title-lg text-[17px] text-on-surface">{row.value}</p>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Payouts */}
        <Card>
          <h2 className="font-title-lg text-title-lg text-on-surface">{o.payoutsTitle}</h2>
          <div className="mt-5 space-y-4">
            <div className="flex items-center gap-3 rounded-xl bg-primary-fixed/40 p-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-on-primary">
                <span className="material-symbols-outlined text-[20px]">check</span>
              </span>
              <div>
                <p className="font-label-sm text-label-sm text-on-primary-fixed-variant">{o.payoutsPaid}</p>
                <p className="font-title-lg text-[16px] text-on-surface">
                  {fmtMoney(d.payouts.success.by_currency, locale)}
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {fmtInt(d.payouts.success.count, locale)}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-surface-container p-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary-container text-on-surface">
                <span className="material-symbols-outlined text-[20px]">schedule</span>
              </span>
              <div>
                <p className="font-label-sm text-label-sm text-on-surface-variant">{o.payoutsPending}</p>
                <p className="font-title-lg text-[16px] text-on-surface">
                  {fmtMoney(d.payouts.pending.by_currency, locale)}
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {fmtInt(d.payouts.pending.count, locale)}
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}