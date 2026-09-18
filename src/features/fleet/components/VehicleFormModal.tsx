"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { ApiError } from "@/lib/api-client";
import { inputClass } from "@/features/auth/fieldStyles";
import { createVehicle } from "@/features/fleet/api/fleet.api";
import type { Vehicle, VehicleType } from "@/features/fleet/types";

export default function VehicleFormModal({
  vehicleTypes,
  onClose,
  onCreated,
}: {
  vehicleTypes: VehicleType[];
  onClose: () => void;
  onCreated: (vehicle: Vehicle) => void;
}) {
  const { t } = useI18n();
  const v = t.operator.vehicles;

  const [vehicleType, setVehicleType] = useState("");
  const [brand, setBrand] = useState("");
  const [modelName, setModelName] = useState("");
  const [registration, setRegistration] = useState("");
  const [capacity, setCapacity] = useState("");
  const [amenities, setAmenities] = useState("");

  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setFieldErrors({});
    setSubmitting(true);

    const amenityList = amenities
      .split(",")
      .map((a) => a.trim())
      .filter(Boolean);

    try {
      const created = await createVehicle({
        vehicle_type: vehicleType,
        brand: brand.trim(),
        model_name: modelName.trim(),
        registration_number: registration.trim(),
        capacity: Number(capacity),
        amenities: amenityList.length ? amenityList : undefined,
      });
      onCreated(created);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.fieldErrors && Object.keys(err.fieldErrors).length ? null : err.message);
        setFieldErrors(err.fieldErrors);
      } else {
        setError(v.retry);
      }
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      <button
        type="button"
        aria-label={v.cancel}
        onClick={onClose}
        className="absolute inset-0 bg-inverse-surface/40"
      />
      <div className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-surface p-6 shadow-xl sm:rounded-3xl md:p-8">
        <div className="flex items-center justify-between">
          <h2 className="font-headline-md text-headline-md tracking-tight text-on-surface">{v.addTitle}</h2>
          <button
            type="button"
            aria-label={v.cancel}
            onClick={onClose}
            className="grid h-9 w-9 place-items-center rounded-full text-on-surface-variant hover:bg-surface-container"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {error && (
          <div className="mt-5 rounded-xl border border-error/30 bg-error/5 px-4 py-3 font-body-sm text-body-sm text-error">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label htmlFor="vehicleType" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
              {v.vehicleType}
            </label>
            <select
              id="vehicleType"
              required
              value={vehicleType}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setVehicleType(e.target.value)}
              className={inputClass}
            >
              <option value="" disabled>
                {v.selectType}
              </option>
              {vehicleTypes.map((vt) => (
                <option key={vt.code} value={vt.code}>
                  {vt.name}
                </option>
              ))}
            </select>
            {fieldErrors.vehicle_type && (
              <p className="mt-1 font-body-sm text-body-sm text-error">{fieldErrors.vehicle_type}</p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="brand" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
                {v.brand}
              </label>
              <input
                id="brand"
                type="text"
                required
                value={brand}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setBrand(e.target.value)}
                placeholder={v.brandPlaceholder}
                className={inputClass}
              />
              {fieldErrors.brand && (
                <p className="mt-1 font-body-sm text-body-sm text-error">{fieldErrors.brand}</p>
              )}
            </div>
            <div>
              <label htmlFor="modelName" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
                {v.modelName}
              </label>
              <input
                id="modelName"
                type="text"
                required
                value={modelName}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setModelName(e.target.value)}
                placeholder={v.modelPlaceholder}
                className={inputClass}
              />
              {fieldErrors.model_name && (
                <p className="mt-1 font-body-sm text-body-sm text-error">{fieldErrors.model_name}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="registration" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
              {v.registration}
            </label>
            <input
              id="registration"
              type="text"
              required
              value={registration}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setRegistration(e.target.value)}
              placeholder={v.registrationPlaceholder}
              className={inputClass}
            />
            {fieldErrors.registration_number && (
              <p className="mt-1 font-body-sm text-body-sm text-error">{fieldErrors.registration_number}</p>
            )}
          </div>

          <div>
            <label htmlFor="capacity" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
              {v.capacity}
            </label>
            <input
              id="capacity"
              type="number"
              min={1}
              required
              value={capacity}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCapacity(e.target.value)}
              placeholder="30"
              className={inputClass}
            />
            <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">{v.capacityHint}</p>
            {fieldErrors.capacity && (
              <p className="mt-1 font-body-sm text-body-sm text-error">{fieldErrors.capacity}</p>
            )}
          </div>

          <div>
            <label htmlFor="amenities" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
              {v.amenities}
            </label>
            <input
              id="amenities"
              type="text"
              value={amenities}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAmenities(e.target.value)}
              placeholder="AC, WiFi, USB"
              className={inputClass}
            />
            <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">{v.amenitiesHint}</p>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-outline-variant/60 px-5 py-2.5 font-label-lg text-label-lg text-on-surface transition-colors hover:border-primary hover:text-primary"
            >
              {v.cancel}
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-full bg-primary px-6 py-2.5 font-label-lg text-label-lg text-on-primary transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? v.saving : v.save}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}