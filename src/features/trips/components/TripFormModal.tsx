"use client";

import Link from "next/link";
import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { toWallInput, zonedToUtcISO } from "@/lib/time";
import { ApiError } from "@/lib/api-client";
import { inputClass } from "@/features/auth/fieldStyles";
import { createTrip, updateTrip } from "@/features/trips/api/trips.api";
import type { Driver } from "@/features/fleet/drivers";
import { createRoute } from "@/features/routing/api/routing.api";
import type { Trip } from "@/features/trips/types";
import type { Route } from "@/features/routing/types";
import type { Vehicle } from "@/features/fleet/types";
import type { City, Currency } from "@/features/geo/types";


export default function TripFormModal({
  trip,
  drivers = [],
  vehicles,
  routes,
  cities,
  currencies,
  onClose,
  onRouteCreated,
  onCreated,
}: {
  /** When set, edits this DRAFT trip instead of creating one. */
  trip?: Trip | null;
  drivers?: Driver[];
  vehicles: Vehicle[];
  routes: Route[];
  cities: City[];
  currencies: Currency[];
  onClose: () => void;
  onRouteCreated: (route: Route) => void;
  onCreated: (trip: Trip) => void;
}) {
  const { t } = useI18n();
  const tr = t.operator.trips;

  const editing = Boolean(trip);
  const [routeMode, setRouteMode] = useState<"existing" | "new">(
    trip || routes.length > 0 ? "existing" : "new",
  );
  const [routeId, setRouteId] = useState(trip?.route ?? "");
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [vehicleId, setVehicleId] = useState(trip?.vehicle ?? "");
  const [driverId, setDriverId] = useState(trip?.driver ?? "");
  // Times are typed in the departure city's local time, whatever the browser's zone.
  const [departure, setDeparture] = useState(toWallInput(trip?.departure_local));
  const [arrival, setArrival] = useState(toWallInput(trip?.arrival_local));
  const [price, setPrice] = useState(trip?.price ?? "");
  const [currency, setCurrency] = useState(trip?.currency ?? "");
  const zoneOfCity = (cityId: string) => cities.find((c) => c.id === cityId)?.timezone ?? "Africa/Lubumbashi";
  const originZone = (rid: string) => zoneOfCity(routes.find((r) => r.id === rid)?.origin ?? origin);
  const currentZone = routeMode === "new" ? zoneOfCity(origin) : originZone(routeId);
  const activeDrivers = drivers.filter((d) => d.status === "ACTIVE" || d.id === trip?.driver);

  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setFieldErrors({});
    setSubmitting(true);
    try {
      let route = routeId;
      if (routeMode === "new") {
        const o = cities.find((c) => c.id === origin);
        const d = cities.find((c) => c.id === destination);
        const created = await createRoute({
          origin,
          destination,
          name: o && d ? `${o.name} → ${d.name}` : undefined,
        });
        onRouteCreated(created);
        route = created.id;
      }

      const payload = {
        route,
        vehicle: vehicleId,
        driver: driverId || null,
        departure_datetime: zonedToUtcISO(departure, originZone(route)),
        arrival_datetime: arrival ? zonedToUtcISO(arrival, originZone(route)) : undefined,
        price,
        currency,
      };
      onCreated(trip ? await updateTrip(trip.id, payload) : await createTrip(payload));
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.fieldErrors && Object.keys(err.fieldErrors).length ? null : err.message);
        setFieldErrors(err.fieldErrors);
      } else {
        setError(tr.retry);
      }
      setSubmitting(false);
    }
  }

  const noVehicles = vehicles.length === 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label={editing ? tr.editTitle : tr.addTitle}
    >
      <button type="button" aria-label={tr.cancel} onClick={onClose} className="absolute inset-0 bg-inverse-surface/40" />
      <div className="relative z-10 max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-surface p-6 shadow-xl sm:rounded-3xl md:p-8">
        <div className="flex items-center justify-between">
          <h2 className="font-headline-md text-headline-md tracking-tight text-on-surface">{editing ? tr.editTitle : tr.addTitle}</h2>
          <button
            type="button"
            aria-label={tr.cancel}
            onClick={onClose}
            className="grid h-9 w-9 place-items-center rounded-full text-on-surface-variant hover:bg-surface-container"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {noVehicles ? (
          <div className="mt-6 flex flex-col items-center rounded-2xl border border-dashed border-outline-variant/50 px-6 py-10 text-center">
            <span className="material-symbols-outlined text-[28px] text-primary">directions_bus</span>
            <p className="mt-3 font-body-md text-body-md text-on-surface-variant">{tr.noVehicles}</p>
            <Link
              href="/operator/vehicles"
              className="mt-5 rounded-full bg-primary px-5 py-2.5 font-label-lg text-label-lg text-on-primary transition-colors hover:bg-primary-container"
            >
              {tr.goToVehicles}
            </Link>
          </div>
        ) : (
          <>
            {error && (
              <div className="mt-5 rounded-xl border border-error/30 bg-error/5 px-4 py-3 font-body-sm text-body-sm text-error">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              {/* route */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="font-label-sm text-label-sm text-on-surface-variant">{tr.route}</label>
                  {routes.length > 0 && (
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => setRouteMode("existing")}
                        aria-pressed={routeMode === "existing"}
                        className={`rounded-full px-3 py-1 font-label-sm text-label-sm transition-colors ${
                          routeMode === "existing" ? "bg-on-surface text-on-primary" : "bg-surface-container-low text-on-surface-variant"
                        }`}
                      >
                        {tr.selectRoute}
                      </button>
                      <button
                        type="button"
                        onClick={() => setRouteMode("new")}
                        aria-pressed={routeMode === "new"}
                        className={`rounded-full px-3 py-1 font-label-sm text-label-sm transition-colors ${
                          routeMode === "new" ? "bg-on-surface text-on-primary" : "bg-surface-container-low text-on-surface-variant"
                        }`}
                      >
                        {tr.newRoute}
                      </button>
                    </div>
                  )}
                </div>

                {routeMode === "existing" ? (
                  <select
                    required
                    value={routeId}
                    onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setRouteId(e.target.value)}
                    className={inputClass}
                  >
                    <option value="" disabled>
                      {tr.selectRoute}
                    </option>
                    {routes.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <select
                      required
                      aria-label={tr.origin}
                      value={origin}
                      onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setOrigin(e.target.value)}
                      className={inputClass}
                    >
                      <option value="" disabled>
                        {tr.origin}
                      </option>
                      {cities.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                    <select
                      required
                      aria-label={tr.destination}
                      value={destination}
                      onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setDestination(e.target.value)}
                      className={inputClass}
                    >
                      <option value="" disabled>
                        {tr.destination}
                      </option>
                      {cities.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
                {(fieldErrors.route || fieldErrors.origin || fieldErrors.destination) && (
                  <p className="mt-1 font-body-sm text-body-sm text-error">
                    {fieldErrors.route || fieldErrors.origin || fieldErrors.destination}
                  </p>
                )}
              </div>

              {/* vehicle */}
              <div>
                <label htmlFor="vehicle" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
                  {tr.vehicle}
                </label>
                <select
                  id="vehicle"
                  required
                  value={vehicleId}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setVehicleId(e.target.value)}
                  className={inputClass}
                >
                  <option value="" disabled>
                    {tr.selectVehicle}
                  </option>
                  {vehicles.map((veh) => (
                    <option key={veh.id} value={veh.id}>
                      {veh.brand} {veh.model_name} · {veh.registration_number}
                    </option>
                  ))}
                </select>
                {fieldErrors.vehicle && (
                  <p className="mt-1 font-body-sm text-body-sm text-error">{fieldErrors.vehicle}</p>
                )}
              </div>

              {/* driver (optional) */}
              <div>
                <label htmlFor="driver" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
                  {tr.driver}
                </label>
                <select
                  id="driver"
                  value={driverId}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setDriverId(e.target.value)}
                  className={inputClass}
                >
                  <option value="">{tr.noDriver}</option>
                  {activeDrivers.map((drv) => (
                    <option key={drv.id} value={drv.id}>
                      {drv.full_name}
                      {drv.license_valid ? "" : ` (${tr.licenseExpired})`}
                    </option>
                  ))}
                </select>
                {fieldErrors.driver && <p className="mt-1 font-body-sm text-body-sm text-error">{fieldErrors.driver}</p>}
              </div>

              {/* departure + arrival, in the departure city's local time */}
              <p className="-mb-2 font-body-sm text-body-sm text-on-surface-variant">
                {tr.localTimeHint.replace("{zone}", currentZone.replace(/^Africa\//, "").replace(/_/g, " "))}
              </p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="departure" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
                    {tr.departure}
                  </label>
                  <input
                    id="departure"
                    type="datetime-local"
                    required
                    value={departure}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDeparture(e.target.value)}
                    className={inputClass}
                  />
                  {fieldErrors.departure_datetime && (
                    <p className="mt-1 font-body-sm text-body-sm text-error">{fieldErrors.departure_datetime}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="arrival" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
                    {tr.arrival} <span className="text-outline">{tr.optional}</span>
                  </label>
                  <input
                    id="arrival"
                    type="datetime-local"
                    value={arrival}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setArrival(e.target.value)}
                    className={inputClass}
                  />
                  {fieldErrors.arrival_datetime && (
                    <p className="mt-1 font-body-sm text-body-sm text-error">{fieldErrors.arrival_datetime}</p>
                  )}
                </div>
              </div>

              {/* price + currency */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="price" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
                    {tr.price}
                  </label>
                  <input
                    id="price"
                    type="number"
                    min={0}
                    step="0.01"
                    required
                    value={price}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPrice(e.target.value)}
                    placeholder="20.00"
                    className={inputClass}
                  />
                  {fieldErrors.price && (
                    <p className="mt-1 font-body-sm text-body-sm text-error">{fieldErrors.price}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="currency" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
                    {tr.currency}
                  </label>
                  <select
                    id="currency"
                    required
                    value={currency}
                    onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setCurrency(e.target.value)}
                    className={inputClass}
                  >
                    <option value="" disabled>
                      {tr.selectCurrency}
                    </option>
                    {currencies.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.code}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.currency && (
                    <p className="mt-1 font-body-sm text-body-sm text-error">{fieldErrors.currency}</p>
                  )}
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-outline-variant/60 px-5 py-2.5 font-label-lg text-label-lg text-on-surface transition-colors hover:border-primary hover:text-primary"
                >
                  {tr.cancel}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-full bg-primary px-6 py-2.5 font-label-lg text-label-lg text-on-primary transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? tr.saving : editing ? tr.saveChanges : tr.save}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}