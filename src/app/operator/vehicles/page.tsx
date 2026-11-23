"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { ApiError } from "@/lib/api-client";
import { getMyOperator } from "@/features/operator/api/operators.api";
import {
  deleteVehicle,
  listVehicleTypes,
  listVehicles,
} from "@/features/fleet/api/fleet.api";
import type {
  Vehicle,
  VehicleStatus,
  VehicleType,
} from "@/features/fleet/types";
import VehicleFormModal from "@/features/fleet/components/VehicleFormModal";
import SeatMapEditorModal from "@/features/fleet/components/SeatMapEditorModal";

type Load = "loading" | "ready" | "setup" | "error";

const statusChip: Record<VehicleStatus, string> = {
  ACTIVE: "bg-primary-fixed/60 text-on-primary-fixed-variant",
  INACTIVE: "bg-surface-container text-on-surface-variant",
  MAINTENANCE: "bg-secondary-fixed text-on-secondary-fixed",
};

export default function OperatorVehiclesPage() {
  const { t } = useI18n();
  const v = t.operator.vehicles;

  const [load, setLoad] = useState<Load>("loading");
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [types, setTypes] = useState<VehicleType[]>([]);
  const [reloadKey, setReloadKey] = useState(0);

  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<Vehicle | null>(null);
  const [seatVehicle, setSeatVehicle] = useState<Vehicle | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const typeName = (code: string) =>
    types.find((x) => x.code === code)?.name ?? code;

  const statusLabel = (st: VehicleStatus) =>
    st === "ACTIVE"
      ? v.statusActive
      : st === "MAINTENANCE"
        ? v.statusMaintenance
        : v.statusInactive;

  useEffect(() => {
    const controller = new AbortController();
    let active = true;


    getMyOperator(controller.signal)
      .then(() =>
        Promise.all([
          listVehicles(controller.signal),
          listVehicleTypes(controller.signal),
        ])
      )
      .then((result) => {
        if (!active || !result) return;

        setVehicles(result[0]);
        setTypes(result[1]);
        setLoad("ready");
      })
      .catch((err) => {
        if (!active) return;

        if (err instanceof ApiError && err.status === 404) {
          setLoad("setup");
        } else {
          setLoad("error");
        }
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [reloadKey]);

  function handleSaved(saved: Vehicle) {
    setVehicles((prev) =>
      prev.some((x) => x.id === saved.id)
        ? prev.map((x) => (x.id === saved.id ? saved : x))
        : [saved, ...prev]
    );
    setAdding(false);
    setEditing(null);
  }

  async function handleDelete(id: string) {
    setDeletingId(id);

    try {
      await deleteVehicle(id);

      setVehicles((prev) =>
        prev.filter((veh) => veh.id !== id)
      );

      setConfirmId(null);
    } catch {
      /* keep the row; a transient failure shouldn't remove it */
    } finally {
      setDeletingId(null);
    }
  }

  const heading = (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="font-headline-md text-headline-md tracking-tight text-on-surface">
          {v.title}
        </h1>

        <p className="mt-1 font-body-md text-body-md text-on-surface-variant">
          {v.subtitle}
        </p>
      </div>

      {load === "ready" && (
        <button
          type="button"
          onClick={() => setAdding(true)}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 font-label-lg text-label-lg text-on-primary shadow-sm transition-colors hover:bg-primary-container"
        >
          <span className="material-symbols-outlined text-[20px]">
            add
          </span>

          {v.addVehicle}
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
            <div
              key={i}
              className="h-20 animate-pulse rounded-2xl border border-outline-variant/40 bg-surface-container"
            />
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
            <span className="material-symbols-outlined text-[28px]">
              store
            </span>
          </span>

          <h2 className="mt-5 font-title-lg text-title-lg text-on-surface">
            {v.setupTitle}
          </h2>

          <p className="mt-1 max-w-sm font-body-md text-body-md text-on-surface-variant">
            {v.setupText}
          </p>

          <Link
            href="/operator/settings"
            className="mt-6 rounded-full bg-primary px-5 py-2.5 font-label-lg text-label-lg text-on-primary transition-colors hover:bg-primary-container"
          >
            {v.goToSettings}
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
            <span className="material-symbols-outlined text-[28px]">
              error
            </span>
          </span>

          <p className="mt-5 font-body-md text-body-md text-on-surface-variant">
            {v.loadError}
          </p>

          <button
            type="button"
            onClick={() => {
              setLoad("loading");
              setReloadKey((k) => k + 1);
            }}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-outline-variant/60 px-5 py-2.5 font-label-lg text-label-lg text-on-surface transition-colors hover:border-primary hover:text-primary"
          >
            <span className="material-symbols-outlined text-[18px]">
              refresh
            </span>

            {v.retry}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl">
      {heading}

      {vehicles.length === 0 ? (
        <div className="mt-6 rounded-3xl border border-dashed border-outline-variant/50 bg-surface px-6 py-16 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-surface-container text-primary">
            <span className="material-symbols-outlined text-[28px]">
              directions_bus
            </span>
          </span>

          <p className="mt-4 font-body-md text-body-md text-on-surface-variant">
            {v.empty}
          </p>
        </div>
      ) : (
        <ul className="mt-6 space-y-3">
          {vehicles.map((veh) => (
            <li
              key={veh.id}
              className="rounded-2xl border border-outline-variant/40 bg-surface p-4 md:p-5"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface-container text-primary">
                  <span className="material-symbols-outlined text-[22px]">
                    directions_bus
                  </span>
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="truncate font-title-lg text-[16px] text-on-surface">
                      {veh.brand} {veh.model_name}
                    </p>

                    {veh.is_verified && (
                      <span className="inline-flex items-center gap-1 font-label-sm text-label-sm text-primary">
                        <span className="material-symbols-outlined text-[14px]">
                          verified
                        </span>

                        {v.verified}
                      </span>
                    )}
                  </div>

                  <p className="truncate font-body-sm text-body-sm text-on-surface-variant">
                    {typeName(veh.vehicle_type)} ·{" "}
                    {veh.registration_number} ·{" "}
                    {veh.seat_count} {v.seatsLabel}
                  </p>
                </div>

                <span className="shrink-0 rounded-full bg-surface-container px-2.5 py-0.5 font-label-sm text-label-sm text-on-surface-variant">
                  {veh.seat_selection_mode === "FREE" ? v.seatChoiceChip : v.autoSeatChip}
                </span>

                <span
                  className={`shrink-0 rounded-full px-2.5 py-0.5 font-label-sm text-label-sm ${statusChip[veh.status]}`}
                >
                  {statusLabel(veh.status)}
                </span>

                <button
                  type="button"
                  onClick={() => setEditing(veh)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-outline-variant/60 px-3 py-1.5 font-label-sm text-label-sm text-on-surface-variant transition-colors hover:border-primary hover:text-primary"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    edit
                  </span>

                  {v.edit}
                </button>

                <button
                  type="button"
                  onClick={() => setSeatVehicle(veh)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-outline-variant/60 px-3 py-1.5 font-label-sm text-label-sm text-on-surface-variant transition-colors hover:border-primary hover:text-primary"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    event_seat
                  </span>

                  {v.editSeatMap}
                </button>

                {confirmId === veh.id ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleDelete(veh.id)}
                      disabled={deletingId === veh.id}
                      className="rounded-full bg-error px-3 py-1.5 font-label-sm text-label-sm text-on-primary disabled:opacity-60"
                    >
                      {v.confirmDelete}
                    </button>

                    <button
                      type="button"
                      onClick={() => setConfirmId(null)}
                      className="rounded-full border border-outline-variant/60 px-3 py-1.5 font-label-sm text-label-sm text-on-surface-variant"
                    >
                      {v.cancel}
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    aria-label={v.deleteVehicle}
                    onClick={() => setConfirmId(veh.id)}
                    className="grid h-9 w-9 place-items-center rounded-full text-on-surface-variant transition-colors hover:bg-error/10 hover:text-error"
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      delete
                    </span>
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      {(adding || editing) && (
        <VehicleFormModal
          vehicleTypes={types}
          vehicle={editing}
          onClose={() => {
            setAdding(false);
            setEditing(null);
          }}
          onSaved={handleSaved}
        />
      )}

      {seatVehicle && (
        <SeatMapEditorModal
          vehicle={seatVehicle}
          onClose={() => setSeatVehicle(null)}
          onSaved={(seatCount) => {
            setVehicles((prev) =>
              prev.map((x) =>
                x.id === seatVehicle.id
                  ? {
                      ...x,
                      seat_count: seatCount,
                      capacity: seatCount,
                    }
                  : x,
              ),
            );

            setSeatVehicle(null);
          }}
        />
      )}
    </div>
  );
}