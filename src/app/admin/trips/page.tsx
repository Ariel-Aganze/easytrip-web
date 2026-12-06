"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { fmtMoney } from "@/lib/format";
import { fmtLocalDateTime, offsetLabel } from "@/lib/time";
import { usePagedList } from "@/lib/usePagedList";
import { inputClass } from "@/features/auth/fieldStyles";
import { Alert, Chip, EmptyState, ErrorState, FormField, ListSkeleton, Modal, PageHeader, useErrorMessage } from "@/components/ui";
import { FilterBar, SelectFilter } from "@/components/ui/filters";
import { btnDanger, btnSecondary, btnSmall, card, labelClass } from "@/components/ui/styles";
import LoadMoreButton from "@/components/ui/LoadMoreButton";
import { cancelAdminTrip, listAdminTrips, nextPage, type AdminTrip, type TripStatus } from "@/features/admin/api/backoffice.api";

const STATUSES: TripStatus[] = ["PUBLISHED", "DRAFT", "COMPLETED", "CANCELLED"];
const tone = (s: TripStatus) => (s === "PUBLISHED" ? "success" : s === "CANCELLED" ? "danger" : "neutral");

export default function AdminTripsPage() {
  const { t, locale } = useI18n();
  const tr = t.admin.trips;
  const [status, setStatus] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [cancelling, setCancelling] = useState<AdminTrip | null>(null);

  const trips = usePagedList(`trips:${status}:${from}:${to}`, (signal) =>
    listAdminTrips({ status, date_from: from, date_to: to }, signal),
  );

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader title={tr.title} subtitle={tr.subtitle} />
      <FilterBar>
        <SelectFilter
          id="f-status"
          label={tr.status}
          value={status}
          onChange={setStatus}
          options={STATUSES.map((s) => ({ value: s, label: tr[`status${s}`] }))}
        />
        <div>
          <label htmlFor="f-from" className={labelClass}>
            {tr.from}
          </label>
          <input id="f-from" type="date" value={from} onChange={(e) => setFrom(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label htmlFor="f-to" className={labelClass}>
            {tr.to}
          </label>
          <input id="f-to" type="date" value={to} onChange={(e) => setTo(e.target.value)} className={inputClass} />
        </div>
      </FilterBar>

      {trips.status === "loading" ? (
        <ListSkeleton />
      ) : trips.status === "error" ? (
        <ErrorState error={trips.error} onRetry={trips.reload} />
      ) : trips.items.length === 0 ? (
        <EmptyState icon="route" text={tr.empty} />
      ) : (
        <>
          <ul className="mt-6 space-y-3">
            {trips.items.map((trip) => (
              <li key={trip.id} className={card}>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="truncate font-title-lg text-[16px] text-on-surface">{trip.route_label}</p>
                      <Chip tone={tone(trip.status)}>{tr[`status${trip.status}`]}</Chip>
                    </div>
                    <p className="truncate font-body-sm text-body-sm text-on-surface-variant">
                      {trip.operator_name} · {fmtLocalDateTime(trip.departure_local, locale)} ({offsetLabel(trip.departure_local)}) · {trip.vehicle_registration}
                      {trip.driver_name ? ` · ${tr.driver}: ${trip.driver_name}` : ""}
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {fmtMoney(trip.price, trip.currency, locale)} · {trip.seats_booked}/{trip.total_seats} {tr.seats}
                    </p>
                  </div>
                  {(trip.status === "PUBLISHED" || trip.status === "DRAFT") && (
                    <button type="button" onClick={() => setCancelling(trip)} className={btnSmall}>
                      <span className="material-symbols-outlined text-[18px]">cancel</span>
                      {tr.cancel}
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <LoadMoreButton next={trips.next} fetchNext={(n) => nextPage<AdminTrip>(n)} onLoaded={trips.append} />
        </>
      )}

      {cancelling && (
        <CancelTripModal
          trip={cancelling}
          onClose={() => setCancelling(null)}
          onDone={(updated) => {
            trips.replace((r) => r.id === updated.id, updated);
            setCancelling(null);
          }}
        />
      )}
    </div>
  );
}

function CancelTripModal({ trip, onClose, onDone }: { trip: AdminTrip; onClose: () => void; onDone: (t: AdminTrip) => void }) {
  const { t } = useI18n();
  const tr = t.admin.trips;
  const errorMessage = useErrorMessage();
  const [reason, setReason] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit() {
    setSaving(true);
    setError(null);
    try {
      onDone(await cancelAdminTrip(trip.id, reason.trim()));
    } catch (err) {
      setError(errorMessage(err));
      setSaving(false);
    }
  }

  return (
    <Modal title={tr.cancelTitle} onClose={onClose} size="md">
      <div className="mt-5 space-y-4">
        <p className="font-body-md text-body-md text-on-surface">{trip.route_label}</p>
        <Alert tone="info">{tr.cancelWarning}</Alert>
        {error && <Alert>{error}</Alert>}
        <FormField id="cancel-reason" label={tr.reasonLabel}>
          <input id="cancel-reason" value={reason} onChange={(e) => setReason(e.target.value)} className={inputClass} />
        </FormField>
        <div className="flex justify-end gap-3 pt-2">
          <button type="button" onClick={onClose} className={btnSecondary}>
            {t.common.close}
          </button>
          <button type="button" onClick={submit} disabled={saving || !reason.trim()} className={btnDanger}>
            {tr.confirmCancel}
          </button>
        </div>
      </div>
    </Modal>
  );
}
