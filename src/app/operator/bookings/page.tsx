"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { fmtLocalDateTime } from "@/lib/time";
import LoadMoreButton from "@/components/ui/LoadMoreButton";
import { ApiError } from "@/lib/api-client";
import { inputClass } from "@/features/auth/fieldStyles";
import { getMyOperator } from "@/features/operator/api/operators.api";
import { listBookings, listBookingsNext } from "@/features/bookings/api/bookings.api";
import { listTrips } from "@/features/trips/api/trips.api";
import { listRoutes } from "@/features/routing/api/routing.api";
import type { Booking, BookingStatus, PaymentStatus } from "@/features/bookings/types";
import type { Trip } from "@/features/trips/types";
import type { Route } from "@/features/routing/types";

type Load = "loading" | "ready" | "setup" | "error";

const BOOKING_STATUSES: BookingStatus[] = ["PENDING", "CONFIRMED", "CANCELLED", "EXPIRED"];

const bookingChip: Record<BookingStatus, string> = {
  PENDING: "bg-secondary-fixed text-on-secondary-fixed",
  CONFIRMED: "bg-primary-fixed/60 text-on-primary-fixed-variant",
  CANCELLED: "bg-error/10 text-error",
  EXPIRED: "bg-surface-container text-on-surface-variant",
};

const payChip: Record<PaymentStatus, string> = {
  PENDING: "bg-secondary-fixed text-on-secondary-fixed",
  SUCCESS: "bg-primary-fixed/60 text-on-primary-fixed-variant",
  FAILED: "bg-error/10 text-error",
  REFUNDED: "bg-surface-container text-on-surface-variant",
};

export default function OperatorBookingsPage() {
  const { t, locale } = useI18n();
  const b = t.operator.bookings;

  const [load, setLoad] = useState<Load>("loading");
  const [trips, setTrips] = useState<Trip[]>([]);
  const [routes, setRoutes] = useState<Route[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [bookingsNext, setBookingsNext] = useState<string | null>(null);
  const [bookingsLoading, setBookingsLoading] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);

  const [filterTrip, setFilterTrip] = useState("");
  const [filterStatus, setFilterStatus] = useState<"" | BookingStatus>("");

  // Operator + trips + routes (the labels the booking rows and the trip filter need).
  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    getMyOperator(controller.signal)
      .then(() => Promise.all([listTrips(controller.signal), listRoutes(controller.signal)]))
      .then((result) => {
        if (!active || !result) return;
        setTrips(result[0]);
        setRoutes(result[1]);
        setLoad("ready");
      })
      .catch((err) => {
        if (!active) return;
        if (err instanceof ApiError && err.status === 404) setLoad("setup");
        else setLoad("error");
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [reloadKey]);

  // Bookings — reloaded whenever a filter changes (server-side filtering).
  useEffect(() => {
    if (load !== "ready") return;
    const controller = new AbortController();
    let active = true;

    listBookings({ trip: filterTrip || undefined, status: filterStatus || undefined }, controller.signal)
      .then((page) => {
        if (!active) return;
        setBookings(page.items);
        setBookingsNext(page.next);
        setBookingsLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setBookings([]);
        setBookingsLoading(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [load, filterTrip, filterStatus]);

  const routeLabel = (routeId: string) => routes.find((r) => r.id === routeId)?.label ?? "—";
  const tripMeta = (tripId: string) => {
    const trip = trips.find((x) => x.id === tripId);
    if (!trip) return "—";
    const when = fmtLocalDateTime(trip.departure_local, locale, {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
    return `${routeLabel(trip.route)} · ${when}`;
  };

  const bookingLabel = (st: BookingStatus) =>
    st === "CONFIRMED"
      ? b.statusConfirmed
      : st === "PENDING"
        ? b.statusPending
        : st === "CANCELLED"
          ? b.statusCancelled
          : b.statusExpired;

  const payLabel = (st: PaymentStatus) =>
    st === "SUCCESS"
      ? b.paySuccess
      : st === "PENDING"
        ? b.payPending
        : st === "FAILED"
          ? b.payFailed
          : b.payRefunded;

  const heading = (
    <div>
      <h1 className="font-headline-md text-headline-md tracking-tight text-on-surface">{b.title}</h1>
      <p className="mt-1 font-body-md text-body-md text-on-surface-variant">{b.subtitle}</p>
    </div>
  );

  if (load === "loading") {
    return (
      <div className="mx-auto max-w-5xl">
        {heading}
        <div className="mt-6 space-y-3">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-16 animate-pulse rounded-2xl border border-outline-variant/40 bg-surface-container" />
          ))}
        </div>
      </div>
    );
  }

  if (load === "setup") {
    return (
      <div className="mx-auto max-w-5xl">
        {heading}
        <div className="mt-6 flex flex-col items-center rounded-3xl border border-dashed border-outline-variant/50 bg-surface px-6 py-16 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-surface-container text-primary">
            <span className="material-symbols-outlined text-[28px]">store</span>
          </span>
          <h2 className="mt-5 font-title-lg text-title-lg text-on-surface">{b.setupTitle}</h2>
          <p className="mt-1 max-w-sm font-body-md text-body-md text-on-surface-variant">{b.setupText}</p>
          <Link
            href="/operator/settings"
            className="mt-6 rounded-full bg-primary px-5 py-2.5 font-label-lg text-label-lg text-on-primary transition-colors hover:bg-primary-container"
          >
            {b.goToSettings}
          </Link>
        </div>
      </div>
    );
  }

  if (load === "error") {
    return (
      <div className="mx-auto max-w-5xl">
        {heading}
        <div className="mt-6 flex flex-col items-center rounded-2xl border border-outline-variant/40 bg-surface p-10 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-error/10 text-error">
            <span className="material-symbols-outlined text-[28px]">error</span>
          </span>
          <p className="mt-5 font-body-md text-body-md text-on-surface-variant">{b.loadError}</p>
          <button
            type="button"
            onClick={() => {
              setLoad("loading");
              setBookingsLoading(true);
              setReloadKey((k) => k + 1);
            }}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-outline-variant/60 px-5 py-2.5 font-label-lg text-label-lg text-on-surface transition-colors hover:border-primary hover:text-primary"
          >
            <span className="material-symbols-outlined text-[18px]">refresh</span>
            {b.retry}
          </button>
        </div>
      </div>
    );
  }

  const hasFilters = filterTrip !== "" || filterStatus !== "";

  return (
    <div className="mx-auto max-w-5xl">
      {heading}

      {/* filters */}
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="filter-trip" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
            {b.filterTrip}
          </label>
          <select
            id="filter-trip"
            value={filterTrip}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
              setBookingsLoading(true);
              setFilterTrip(e.target.value);
            }}
            className={inputClass}
          >
            <option value="">{b.allTrips}</option>
            {trips.map((trip) => (
              <option key={trip.id} value={trip.id}>
                {tripMeta(trip.id)}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="filter-status" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
            {b.filterStatus}
          </label>
          <select
            id="filter-status"
            value={filterStatus}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
              setBookingsLoading(true);
              setFilterStatus(e.target.value as "" | BookingStatus);
            }}
            className={inputClass}
          >
            <option value="">{b.allStatuses}</option>
            {BOOKING_STATUSES.map((st) => (
              <option key={st} value={st}>
                {bookingLabel(st)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* list */}
      {bookingsLoading ? (
        <div className="mt-6 space-y-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-16 animate-pulse rounded-2xl border border-outline-variant/40 bg-surface-container" />
          ))}
        </div>
      ) : bookings.length === 0 ? (
        <div className="mt-6 rounded-3xl border border-dashed border-outline-variant/50 bg-surface px-6 py-16 text-center">
          <span className="flex mx-auto h-14 w-14 items-center justify-center rounded-2xl bg-surface-container text-primary">
            <span className="material-symbols-outlined text-[28px]">confirmation_number</span>
          </span>
          <p className="mt-4 font-body-md text-body-md text-on-surface-variant">
            {hasFilters ? b.emptyFiltered : b.empty}
          </p>
        </div>
      ) : (
        <ul className="mt-6 space-y-3">
          {bookings.map((bk) => (
            <li key={bk.id} className="rounded-2xl border border-outline-variant/40 bg-surface p-4 md:p-5">
              <div className="flex flex-wrap items-start gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-surface-container font-title-lg text-[15px] text-on-surface">
                  {bk.seat_number ?? b.noSeat}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="truncate font-title-lg text-[16px] text-on-surface">{bk.passenger_name}</p>
                    <span className={`shrink-0 rounded-full px-2.5 py-0.5 font-label-sm text-label-sm ${bookingChip[bk.status]}`}>
                      {bookingLabel(bk.status)}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate font-body-sm text-body-sm text-on-surface-variant">{tripMeta(bk.trip)}</p>
                  <p className="mt-0.5 truncate font-body-sm text-body-sm text-on-surface-variant">
                    {bk.reference}
                    {bk.ticket_number ? ` · ${b.ticket} ${bk.ticket_number}` : ""}
                    {bk.passenger_phone ? ` · ${bk.passenger_phone}` : ""}
                  </p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1">
                  <p className="font-title-lg text-[15px] text-on-surface">
                    {bk.amount} {bk.currency}
                  </p>
                  <span className={`rounded-full px-2.5 py-0.5 font-label-sm text-label-sm ${payChip[bk.payment_status]}`}>
                    {payLabel(bk.payment_status)}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
      {load === "ready" && !bookingsLoading && (
        <LoadMoreButton
          next={bookingsNext}
          fetchNext={listBookingsNext}
          onLoaded={(page) => {
            setBookings((prev) => [...prev, ...page.items]);
            setBookingsNext(page.next);
          }}
        />
      )}
    </div>
  );
}