"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { listTripBookings } from "@/features/bookings/api/bookings.api";
import type { Booking, BookingStatus, PaymentStatus } from "@/features/bookings/types";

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

export default function TripManifestModal({
  tripId,
  tripLabel,
  totalSeats,
  onClose,
}: {
  tripId: string;
  tripLabel: string;
  totalSeats: number;
  onClose: () => void;
}) {
  const { t } = useI18n();
  const b = t.operator.bookings;

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    listTripBookings(tripId, controller.signal)
      .then((rows) => {
        if (!active) return;
        setBookings(rows);
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setLoadError(true);
        setLoading(false);
      });
    return () => {
      active = false;
      controller.abort();
    };
  }, [tripId, reloadKey]);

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

  const confirmed = bookings.filter((x) => x.status === "CONFIRMED").length;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center" role="dialog" aria-modal="true">
      <button type="button" aria-label={b.close} onClick={onClose} className="absolute inset-0 bg-inverse-surface/40" />
      <div className="relative z-10 max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-t-3xl bg-surface p-6 shadow-xl sm:rounded-3xl md:p-8">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="font-headline-md text-headline-md tracking-tight text-on-surface">{b.manifestTitle}</h2>
            <p className="mt-1 truncate font-body-sm text-body-sm text-on-surface-variant">{tripLabel}</p>
          </div>
          <button
            type="button"
            aria-label={b.close}
            onClick={onClose}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-on-surface-variant hover:bg-surface-container"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {!loading && !loadError && (
          <p className="mt-3 font-label-md text-label-md text-on-surface-variant">
            <span className="text-on-surface">
              {confirmed}/{totalSeats}
            </span>{" "}
            {b.confirmedLabel} · {totalSeats} {b.seatsLabel}
          </p>
        )}

        {loading ? (
          <div className="mt-5 space-y-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-14 animate-pulse rounded-xl border border-outline-variant/40 bg-surface-container" />
            ))}
          </div>
        ) : loadError ? (
          <div className="mt-5 rounded-xl border border-error/30 bg-error/5 px-4 py-3 text-center">
            <p className="font-body-sm text-body-sm text-error">{b.loadError}</p>
            <button
              type="button"
              onClick={() => {
                setLoading(true);
                setLoadError(false);
                setReloadKey((k) => k + 1);
              }}
              className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-outline-variant/60 px-4 py-2 font-label-sm text-label-sm text-on-surface transition-colors hover:border-primary hover:text-primary"
            >
              <span className="material-symbols-outlined text-[18px]">refresh</span>
              {b.retry}
            </button>
          </div>
        ) : bookings.length === 0 ? (
          <div className="mt-5 rounded-2xl border border-dashed border-outline-variant/50 px-6 py-12 text-center">
            <span className="material-symbols-outlined text-[28px] text-primary">event_seat</span>
            <p className="mt-3 font-body-md text-body-md text-on-surface-variant">{b.manifestEmpty}</p>
          </div>
        ) : (
          <ul className="mt-5 space-y-2">
            {bookings.map((bk) => (
              <li
                key={bk.id}
                className="flex flex-wrap items-center gap-3 rounded-xl border border-outline-variant/40 bg-surface-container-low p-3"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-surface-container-lowest font-title-lg text-[15px] text-on-surface">
                  {bk.seat_number ?? b.noSeat}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-title-lg text-[15px] text-on-surface">{bk.passenger_name}</p>
                  <p className="truncate font-body-sm text-body-sm text-on-surface-variant">
                    {bk.passenger_phone} · {bk.reference}
                  </p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1">
                  <span className={`rounded-full px-2.5 py-0.5 font-label-sm text-label-sm ${bookingChip[bk.status]}`}>
                    {bookingLabel(bk.status)}
                  </span>
                  <span className={`rounded-full px-2.5 py-0.5 font-label-sm text-label-sm ${payChip[bk.payment_status]}`}>
                    {payLabel(bk.payment_status)}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-outline-variant/60 px-5 py-2.5 font-label-lg text-label-lg text-on-surface transition-colors hover:border-primary hover:text-primary"
          >
            {b.close}
          </button>
        </div>
      </div>
    </div>
  );
}