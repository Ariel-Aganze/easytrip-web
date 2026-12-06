"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { ApiError } from "@/lib/api-client";
import { listSeats, saveSeatLayout } from "@/features/fleet/api/fleet.api";
import type { Vehicle } from "@/features/fleet/types";

const MAX_ROWS = 16;
const MAX_COLS = 8;

// A sensible starting layout (2 + aisle + 2) sized roughly to the capacity.
function defaultGrid(capacity: number): boolean[][] {
  const cols = 5; // seat, seat, aisle, seat, seat
  const rows = Math.min(MAX_ROWS, Math.max(4, Math.ceil((capacity || 20) / 4)));
  return Array.from({ length: rows }, () => Array.from({ length: cols }, (_, c) => c !== 2));
}

// Row-major seat numbers; null cells are the aisle/gap.
function numbering(grid: boolean[][]): (string | null)[][] {
  let n = 0;
  return grid.map((row) => row.map((cell) => (cell ? String(++n) : null)));
}

function Stepper({
  label,
  value,
  onDec,
  onInc,
}: {
  label: string;
  value: number;
  onDec: () => void;
  onInc: () => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="font-label-sm text-label-sm text-on-surface-variant">{label}</span>
      <div className="flex items-center overflow-hidden rounded-full border border-outline-variant/60">
        <button
          type="button"
          onClick={onDec}
          aria-label="−"
          className="grid h-8 w-8 place-items-center text-on-surface-variant hover:bg-surface-container"
        >
          <span className="material-symbols-outlined text-[18px]">remove</span>
        </button>
        <span className="w-8 text-center font-label-md text-label-md text-on-surface">{value}</span>
        <button
          type="button"
          onClick={onInc}
          aria-label="+"
          className="grid h-8 w-8 place-items-center text-on-surface-variant hover:bg-surface-container"
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
        </button>
      </div>
    </div>
  );
}

export default function SeatMapEditorModal({
  vehicle,
  onClose,
  onSaved,
}: {
  vehicle: Vehicle;
  onClose: () => void;
  onSaved: (seatCount: number) => void;
}) {
  const { t } = useI18n();
  const v = t.operator.vehicles;

  const [grid, setGrid] = useState<boolean[][] | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    listSeats(vehicle.id, controller.signal)
      .then((seats) => {
        if (!active) return;
        if (seats.length > 0) {
          const rows = Math.max(...seats.map((s) => s.row)) + 1;
          const cols = Math.max(...seats.map((s) => s.column)) + 1;
          const g = Array.from({ length: rows }, () => Array.from({ length: cols }, () => false));
          seats.forEach((s) => {
            if (s.row < rows && s.column < cols) g[s.row][s.column] = true;
          });
          setGrid(g);
        } else {
          setGrid(defaultGrid(vehicle.capacity));
        }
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
  }, [vehicle.id, vehicle.capacity]);

  const numbers = grid ? numbering(grid) : [];
  const seatCount = grid ? grid.reduce((sum, row) => sum + row.filter(Boolean).length, 0) : 0;
  const rows = grid?.length ?? 0;
  const cols = grid?.[0]?.length ?? 0;

  function toggle(r: number, c: number) {
    setGrid((prev) =>
      prev ? prev.map((row, ri) => (ri === r ? row.map((cell, ci) => (ci === c ? !cell : cell)) : row)) : prev,
    );
  }

  function setRows(next: number) {
    setGrid((prev) => {
      if (!prev) return prev;
      const c = prev[0]?.length ?? 5;
      if (next > prev.length)
        return [
          ...prev,
          ...Array.from({ length: next - prev.length }, () => Array.from({ length: c }, () => false)),
        ];
      return prev.slice(0, next);
    });
  }

  function setCols(next: number) {
    setGrid((prev) =>
      prev
        ? prev.map((row) =>
            next > row.length
              ? [...row, ...Array.from({ length: next - row.length }, () => false)]
              : row.slice(0, next),
          )
        : prev,
    );
  }

  function clearAll() {
    setGrid((prev) => (prev ? prev.map((row) => row.map(() => false)) : prev));
  }

  async function handleSave() {
    if (!grid) return;
    if (seatCount === 0) {
      setError(v.seatMapEmpty);
      return;
    }
    setError(null);
    setSaving(true);
    try {
      const seats = await saveSeatLayout(vehicle.id, numbering(grid));
      onSaved(seats.length);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : v.retry);
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center" role="dialog" aria-modal="true">
      <button type="button" aria-label={v.cancel} onClick={onClose} className="absolute inset-0 bg-inverse-surface/40" />
      <div className="relative z-10 max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-t-3xl bg-surface p-6 shadow-xl sm:rounded-3xl md:p-8">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="font-headline-md text-headline-md tracking-tight text-on-surface">{v.seatMapTitle}</h2>
            <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
              {vehicle.brand} {vehicle.model_name} · {vehicle.registration_number}
            </p>
          </div>
          <button
            type="button"
            aria-label={v.cancel}
            onClick={onClose}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-on-surface-variant hover:bg-surface-container"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <p className="mt-3 font-body-md text-body-md text-on-surface-variant">{v.seatMapSubtitle}</p>

        {loading ? (
          <div className="mt-6 h-64 animate-pulse rounded-2xl border border-outline-variant/40 bg-surface-container" />
        ) : loadError ? (
          <p className="mt-6 rounded-xl border border-error/30 bg-error/5 px-4 py-3 font-body-sm text-body-sm text-error">
            {v.seatMapLoadError}
          </p>
        ) : (
          <>
            {/* controls */}
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <Stepper
                label={v.rows}
                value={rows}
                onDec={() => setRows(Math.max(1, rows - 1))}
                onInc={() => setRows(Math.min(MAX_ROWS, rows + 1))}
              />
              <Stepper
                label={v.columns}
                value={cols}
                onDec={() => setCols(Math.max(1, cols - 1))}
                onInc={() => setCols(Math.min(MAX_COLS, cols + 1))}
              />
              <button
                type="button"
                onClick={clearAll}
                className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-outline-variant/60 px-3.5 py-2 font-label-md text-label-md text-on-surface-variant transition-colors hover:text-on-surface"
              >
                <span className="material-symbols-outlined text-[18px]">backspace</span>
                {v.clearMap}
              </button>
            </div>

            {/* grid */}
            <div className="mt-5 rounded-2xl border border-outline-variant/40 bg-surface-container-low p-4">
              <div className="mb-3 flex items-center justify-center gap-2 font-label-sm text-label-sm text-on-surface-variant">
                <span className="material-symbols-outlined text-[16px]">airline_seat_recline_normal</span>
                {v.front}
              </div>
              <div className="overflow-x-auto">
                <div className="mx-auto w-fit">
                  {grid!.map((row, r) => (
                    <div key={r} className="flex gap-1.5">
                      {row.map((cell, c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => toggle(r, c)}
                          aria-pressed={cell}
                          className={`m-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg font-label-sm text-label-sm transition-colors ${
                            cell
                              ? "bg-primary-fixed/70 text-on-primary-fixed-variant hover:bg-primary-fixed"
                              : "border border-dashed border-outline-variant/50 text-outline hover:bg-surface-container"
                          }`}
                        >
                          {numbers[r][c] ?? ""}
                        </button>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <p className="mt-3 text-center font-label-md text-label-md text-on-surface-variant">
              {seatCount} {v.seatsLabel}
            </p>

            {error && <p className="mt-3 font-body-sm text-body-sm text-error">{error}</p>}

            <div className="mt-5 flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-outline-variant/60 px-5 py-2.5 font-label-lg text-label-lg text-on-surface transition-colors hover:border-primary hover:text-primary"
              >
                {v.cancel}
              </button>
              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className="rounded-full bg-primary px-6 py-2.5 font-label-lg text-label-lg text-on-primary transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? v.savingSeatMap : v.saveSeatMap}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}