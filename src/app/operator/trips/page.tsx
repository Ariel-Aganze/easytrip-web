"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { ApiError } from "@/lib/api-client";
import { getMyOperator } from "@/features/operator/api/operators.api";
import {
  cancelTrip,
  deleteTrip,
  listTrips,
  publishTrip,
  unpublishTrip,
} from "@/features/trips/api/trips.api";
import { listRoutes } from "@/features/routing/api/routing.api";
import { listVehicles } from "@/features/fleet/api/fleet.api";
import { listCities, listCurrencies } from "@/features/geo/api/geo.api";
import type { Trip, TripStatus } from "@/features/trips/types";
import type { Route } from "@/features/routing/types";
import type { Vehicle } from "@/features/fleet/types";
import type { City, Currency } from "@/features/geo/types";
import TripFormModal from "@/features/trips/components/TripFormModal";
import AssignDriverModal from "@/features/trips/components/AssignDriverModal";
import { listDrivers, type Driver } from "@/features/fleet/drivers";
import TripManifestModal from "@/features/bookings/components/TripManifestModal";

type Load = "loading" | "ready" | "setup" | "error";
type Pending = { id: string; kind: "cancel" | "delete" } | null;

const statusChip: Record<TripStatus, string> = {
  DRAFT: "bg-surface-container text-on-surface-variant",
  PUBLISHED: "bg-primary-fixed/60 text-on-primary-fixed-variant",
  CANCELLED: "bg-error/10 text-error",
  COMPLETED: "bg-secondary-fixed text-on-secondary-fixed",
};

export default function OperatorTripsPage() {
  const { t, locale } = useI18n();
  const tr = t.operator.trips;

  const [load, setLoad] = useState<Load>("loading");
  const [trips, setTrips] = useState<Trip[]>([]);
  const [routes, setRoutes] = useState<Route[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [cities, setCities] = useState<City[]>([]);
  const [currencies, setCurrencies] = useState<Currency[]>([]);
  const [reloadKey, setReloadKey] = useState(0);

  const [adding, setAdding] = useState(false);
  const [editingTrip, setEditingTrip] = useState<Trip | null>(null);
  const [driverTrip, setDriverTrip] = useState<Trip | null>(null);
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [pending, setPending] = useState<Pending>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [manifestTrip, setManifestTrip] = useState<Trip | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    getMyOperator(controller.signal)
      .then(() =>
        Promise.all([
          listTrips(controller.signal),
          listRoutes(controller.signal),
          listVehicles(controller.signal),
          listCities(controller.signal),
          listCurrencies(controller.signal),
          listDrivers(controller.signal),
        ]),
      )
      .then((result) => {
        if (!active || !result) return;
        setTrips(result[0]);
        setRoutes(result[1]);
        setVehicles(result[2]);
        setCities(result[3]);
        setCurrencies(result[4]);
        setDrivers(result[5]);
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

  const routeLabel = (id: string) => {
    const r = routes.find((x) => x.id === id);
    return r ? r.label : "—";
  };
  const vehicleLabel = (id: string) => {
    const veh = vehicles.find((x) => x.id === id);
    return veh ? `${veh.brand} ${veh.model_name}` : "—";
  };
  const statusLabel = (st: TripStatus) =>
    st === "DRAFT"
      ? tr.statusDraft
      : st === "PUBLISHED"
        ? tr.statusPublished
        : st === "CANCELLED"
          ? tr.statusCancelled
          : tr.statusCompleted;

  const fmtDate = (iso: string) =>
    new Date(iso).toLocaleString(locale === "fr" ? "fr-FR" : "en-GB", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });

  async function runAction(id: string, action: (id: string) => Promise<Trip>) {
    setBusyId(id);
    try {
      const updated = await action(id);
      setTrips((prev) => prev.map((x) => (x.id === id ? updated : x)));
    } catch {
      /* leave the trip as-is on a transient failure */
    } finally {
      setBusyId(null);
    }
  }

  async function handleCancel(id: string) {
    await runAction(id, cancelTrip);
    setPending(null);
  }

  async function handleDelete(id: string) {
    setBusyId(id);
    try {
      await deleteTrip(id);
      setTrips((prev) => prev.filter((x) => x.id !== id));
      setPending(null);
    } catch {
      /* keep the row */
    } finally {
      setBusyId(null);
    }
  }

  const heading = (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="font-headline-md text-headline-md tracking-tight text-on-surface">{tr.title}</h1>
        <p className="mt-1 font-body-md text-body-md text-on-surface-variant">{tr.subtitle}</p>
      </div>
      {load === "ready" && (
        <button
          type="button"
          onClick={() => setAdding(true)}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 font-label-lg text-label-lg text-on-primary shadow-sm transition-colors hover:bg-primary-container"
        >
          <span className="material-symbols-outlined text-[20px]">add</span>
          {tr.addTrip}
        </button>
      )}
    </div>
  );

  if (load === "loading") {
    return (
      <div className="mx-auto max-w-5xl">
        {heading}
        <div className="mt-6 space-y-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-24 animate-pulse rounded-2xl border border-outline-variant/40 bg-surface-container" />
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
          <h2 className="mt-5 font-title-lg text-title-lg text-on-surface">{tr.setupTitle}</h2>
          <p className="mt-1 max-w-sm font-body-md text-body-md text-on-surface-variant">{tr.setupText}</p>
          <Link
            href="/operator/settings"
            className="mt-6 rounded-full bg-primary px-5 py-2.5 font-label-lg text-label-lg text-on-primary transition-colors hover:bg-primary-container"
          >
            {tr.goToSettings}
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
          <p className="mt-5 font-body-md text-body-md text-on-surface-variant">{tr.loadError}</p>
          <button
            type="button"
            onClick={() => {
              setLoad("loading");
              setReloadKey((k) => k + 1);
            }}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-outline-variant/60 px-5 py-2.5 font-label-lg text-label-lg text-on-surface transition-colors hover:border-primary hover:text-primary"
          >
            <span className="material-symbols-outlined text-[18px]">refresh</span>
            {tr.retry}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl">
      {heading}

      {trips.length === 0 ? (
        <div className="mt-6 rounded-3xl border border-dashed border-outline-variant/50 bg-surface px-6 py-16 text-center">
          <span className="flex mx-auto h-14 w-14 items-center justify-center rounded-2xl bg-surface-container text-primary">
            <span className="material-symbols-outlined text-[28px]">event</span>
          </span>
          <p className="mt-4 font-body-md text-body-md text-on-surface-variant">{tr.empty}</p>
        </div>
      ) : (
        <ul className="mt-6 space-y-3">
          {trips.map((trip) => (
            <li key={trip.id} className="rounded-2xl border border-outline-variant/40 bg-surface p-4 md:p-5">
              <div className="flex flex-wrap items-start gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface-container text-primary">
                  <span className="material-symbols-outlined text-[22px]">route</span>
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="truncate font-title-lg text-[16px] text-on-surface">{routeLabel(trip.route)}</p>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 font-label-sm text-label-sm ${statusChip[trip.status]}`}
                    >
                      {statusLabel(trip.status)}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate font-body-sm text-body-sm text-on-surface-variant">
                    {vehicleLabel(trip.vehicle)} · {fmtDate(trip.departure_datetime)}
                    {trip.driver_name ? ` · ${tr.driverLabel}: ${trip.driver_name}` : ""}
                  </p>
                  <p className="mt-0.5 font-body-sm text-body-sm text-on-surface-variant">
                    {trip.price} {trip.currency} ·{" "}
                    <span className="text-on-surface">
                      {trip.seats_booked}/{trip.total_seats}
                    </span>{" "}
                    {tr.seatsLabel}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setManifestTrip(trip)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant/60 px-3.5 py-1.5 font-label-sm text-label-sm text-on-surface-variant transition-colors hover:border-primary hover:text-primary"
                  >
                    <span className="material-symbols-outlined text-[18px]">group</span>
                    {tr.viewBookings}
                  </button>
                  {trip.status === "DRAFT" && (
                    <button type="button" onClick={() => setEditingTrip(trip)} className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant/60 px-3.5 py-1.5 font-label-sm text-label-sm text-on-surface-variant transition-colors hover:border-primary hover:text-primary disabled:opacity-60">
                      <span className="material-symbols-outlined text-[18px]">edit</span>
                      {tr.edit}
                    </button>
                  )}
                  {trip.status === "PUBLISHED" && (
                    <button type="button" onClick={() => setDriverTrip(trip)} className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant/60 px-3.5 py-1.5 font-label-sm text-label-sm text-on-surface-variant transition-colors hover:border-primary hover:text-primary disabled:opacity-60">
                      <span className="material-symbols-outlined text-[18px]">id_card</span>
                      {tr.assignDriver}
                    </button>
                  )}
                  {trip.status === "DRAFT" && (
                    <button
                      type="button"
                      onClick={() => runAction(trip.id, publishTrip)}
                      disabled={busyId === trip.id}
                      className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-1.5 font-label-sm text-label-sm text-on-primary transition-colors hover:bg-primary-container disabled:opacity-60"
                    >
                      <span className="material-symbols-outlined text-[18px]">publish</span>
                      {tr.publish}
                    </button>
                  )}
                  {trip.status === "PUBLISHED" && (
                    <button
                      type="button"
                      onClick={() => runAction(trip.id, unpublishTrip)}
                      disabled={busyId === trip.id}
                      className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant/60 px-3.5 py-1.5 font-label-sm text-label-sm text-on-surface-variant transition-colors hover:border-primary hover:text-primary disabled:opacity-60"
                    >
                      <span className="material-symbols-outlined text-[18px]">unpublished</span>
                      {tr.unpublish}
                    </button>
                  )}

                  {pending && pending.id === trip.id ? (
                    <div className="inline-flex items-center gap-2 rounded-full bg-surface-container-low px-2 py-1">
                      <span className="pl-1.5 font-label-sm text-label-sm text-on-surface-variant">
                        {pending.kind === "delete" ? tr.confirmDelete : tr.confirmCancel}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          pending.kind === "delete" ? handleDelete(trip.id) : handleCancel(trip.id)
                        }
                        disabled={busyId === trip.id}
                        className="rounded-full bg-error px-3 py-1 font-label-sm text-label-sm text-on-primary disabled:opacity-60"
                      >
                        {tr.yes}
                      </button>
                      <button
                        type="button"
                        onClick={() => setPending(null)}
                        className="rounded-full px-3 py-1 font-label-sm text-label-sm text-on-surface-variant"
                      >
                        {tr.cancel}
                      </button>
                    </div>
                  ) : (
                    <>
                      {(trip.status === "DRAFT" || trip.status === "PUBLISHED") && (
                        <button
                          type="button"
                          onClick={() => setPending({ id: trip.id, kind: "cancel" })}
                          className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant/60 px-3.5 py-1.5 font-label-sm text-label-sm text-on-surface-variant transition-colors hover:border-error hover:text-error"
                        >
                          {tr.cancelTrip}
                        </button>
                      )}
                      <button
                        type="button"
                        aria-label={tr.deleteTrip}
                        onClick={() => setPending({ id: trip.id, kind: "delete" })}
                        className="grid h-9 w-9 place-items-center rounded-full text-on-surface-variant transition-colors hover:bg-error/10 hover:text-error"
                      >
                        <span className="material-symbols-outlined text-[20px]">delete</span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      {editingTrip && (
        <TripFormModal
          key={editingTrip.id}
          trip={editingTrip}
          drivers={drivers}
          vehicles={vehicles}
          routes={routes}
          cities={cities}
          currencies={currencies}
          onClose={() => setEditingTrip(null)}
          onRouteCreated={(route) => setRoutes((prev) => [route, ...prev])}
          onCreated={(saved) => {
            setTrips((prev) => prev.map((x) => (x.id === saved.id ? saved : x)));
            setEditingTrip(null);
          }}
        />
      )}

      {driverTrip && (
        <AssignDriverModal
          key={driverTrip.id}
          trip={driverTrip}
          drivers={drivers}
          onClose={() => setDriverTrip(null)}
          onSaved={(saved) => {
            setTrips((prev) => prev.map((x) => (x.id === saved.id ? saved : x)));
            setDriverTrip(null);
          }}
        />
      )}

      {adding && (
        <TripFormModal
          drivers={drivers}
          vehicles={vehicles}
          routes={routes}
          cities={cities}
          currencies={currencies}
          onClose={() => setAdding(false)}
          onRouteCreated={(route) => setRoutes((prev) => [route, ...prev])}
          onCreated={(trip) => {
            setTrips((prev) => [trip, ...prev]);
            setAdding(false);
          }}
        />
      )}

      {manifestTrip && (
        <TripManifestModal
          tripId={manifestTrip.id}
          tripLabel={routeLabel(manifestTrip.route)}
          totalSeats={manifestTrip.total_seats}
          onClose={() => setManifestTrip(null)}
        />
      )}
    </div>
  );
}