"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { fmtLocalDateTime, offsetLabel } from "@/lib/time";
import { useLoader } from "@/lib/useLoader";
import { inputClass } from "@/features/auth/fieldStyles";
import { Chip, EmptyState, ErrorState, ListSkeleton, PageHeader } from "@/components/ui";
import { btnSmall, card, labelClass } from "@/components/ui/styles";
import { listAgentTrips } from "@/features/agent/api/agent.api";
import type { AgentTrip } from "@/features/agent/types";
import TripManifestModal from "@/features/bookings/components/TripManifestModal";

/** Today in the browser, as YYYY-MM-DD (the API matches it to each departure city's date). */
function today(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export default function AgentTripsPage() {
  const { t, locale } = useI18n();
  const a = t.agent.trips;
  const [day, setDay] = useState(today);
  const [manifest, setManifest] = useState<AgentTrip | null>(null);
  const trips = useLoader(`agent-trips:${day}`, (signal) => listAgentTrips(day, signal));

  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader title={a.title} subtitle={a.subtitle} />
      <div className="mt-6 sm:w-60">
        <label htmlFor="agent-day" className={labelClass}>
          {a.date}
        </label>
        <input id="agent-day" type="date" value={day} onChange={(e) => setDay(e.target.value || today())} className={inputClass} />
      </div>

      {trips.status === "loading" && !trips.data ? (
        <ListSkeleton />
      ) : trips.status === "error" ? (
        <ErrorState error={trips.error} onRetry={trips.reload} />
      ) : !trips.data?.length ? (
        <EmptyState icon="departure_board" text={a.empty} />
      ) : (
        <ul className="mt-6 space-y-3">
          {trips.data.map((trip) => {
            const all = trip.tickets_total;
            const done = trip.tickets_boarded;
            return (
              <li key={trip.id} className={card}>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-title-lg text-[16px] text-on-surface">
                        {fmtLocalDateTime(trip.departure_local, locale, { hour: "2-digit", minute: "2-digit" })} · {trip.route_label}
                      </p>
                      <Chip tone={all > 0 && done === all ? "success" : "info"}>
                        {done}/{all} {a.boarded}
                      </Chip>
                      {trip.status === "COMPLETED" && <Chip>{a.completed}</Chip>}
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {trip.operator_name} · {trip.vehicle_registration} · {offsetLabel(trip.departure_local)}
                      {trip.driver_name ? ` · ${a.driver}: ${trip.driver_name}` : ""} · {trip.seats_booked}/{trip.total_seats}{" "}
                      {a.seatsBooked}
                    </p>
                    {all > 0 && (
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-container" aria-hidden="true">
                        <div className="h-full bg-primary" style={{ width: `${Math.round((done / all) * 100)}%` }} />
                      </div>
                    )}
                  </div>
                  <button type="button" onClick={() => setManifest(trip)} className={btnSmall}>
                    <span className="material-symbols-outlined text-[18px]">group</span>
                    {a.passengers}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {manifest && (
        <TripManifestModal
          key={manifest.id}
          tripId={manifest.id}
          tripLabel={manifest.route_label}
          totalSeats={manifest.total_seats}
          onClose={() => setManifest(null)}
        />
      )}
    </div>
  );
}
