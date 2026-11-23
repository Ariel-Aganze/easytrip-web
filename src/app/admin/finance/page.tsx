"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { inputClass } from "@/features/auth/fieldStyles";
import {
  deleteCommissionRule,
  listCommissionRules,
  previewCommission,
} from "@/features/admin/api/commission.api";
import { listAdminOperators } from "@/features/admin/api/operators.api";
import { listCountries } from "@/features/geo/api/geo.api";
import { listVehicleTypes } from "@/features/fleet/api/fleet.api";
import type { CommissionPreview, CommissionRule, CommissionScope } from "@/features/admin/commission.types";
import type { AdminOperator } from "@/features/admin/operators.types";
import type { Country } from "@/features/geo/types";
import type { VehicleType } from "@/features/fleet/types";
import CommissionRuleModal from "@/features/admin/components/CommissionRuleModal";

type Load = "loading" | "ready" | "error";

export default function AdminFinancePage() {
  const { t } = useI18n();
  const f = t.admin.finance;

  const [load, setLoad] = useState<Load>("loading");
  const [rules, setRules] = useState<CommissionRule[]>([]);
  const [countries, setCountries] = useState<Country[]>([]);
  const [vehicleTypes, setVehicleTypes] = useState<VehicleType[]>([]);
  const [operators, setOperators] = useState<AdminOperator[]>([]);
  const [reloadKey, setReloadKey] = useState(0);

  const [editing, setEditing] = useState<CommissionRule | null>(null);
  const [adding, setAdding] = useState(false);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // preview tool
  const [tripId, setTripId] = useState("");
  const [previewing, setPreviewing] = useState(false);
  const [preview, setPreview] = useState<CommissionPreview | null>(null);
  const [previewError, setPreviewError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    Promise.all([
      listCommissionRules(controller.signal),
      listCountries(controller.signal).catch(() => [] as Country[]),
      listVehicleTypes(controller.signal).catch(() => [] as VehicleType[]),
      listAdminOperators({}, controller.signal).catch(() => [] as AdminOperator[]),
    ])
      .then(([rows, cs, vts, ops]) => {
        if (!active) return;
        setRules(rows);
        setCountries(cs);
        setVehicleTypes(vts);
        setOperators(ops);
        setLoad("ready");
      })
      .catch(() => {
        if (!active) return;
        setLoad("error");
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [reloadKey]);

  const scopeLabel = (sc: CommissionScope) =>
    sc === "GLOBAL"
      ? f.scopeGlobal
      : sc === "COUNTRY"
        ? f.scopeCountry
        : sc === "VEHICLE_TYPE"
          ? f.scopeVehicleType
          : sc === "OPERATOR"
            ? f.scopeOperator
            : f.scopeRoute;

  const targetLabel = (rule: CommissionRule) => {
    switch (rule.scope_type) {
      case "GLOBAL":
        return f.global;
      case "COUNTRY":
        return countries.find((c) => c.code === rule.country)?.name ?? rule.country ?? f.none;
      case "VEHICLE_TYPE":
        return vehicleTypes.find((v) => v.code === rule.vehicle_type)?.name ?? rule.vehicle_type ?? f.none;
      case "OPERATOR":
        return operators.find((o) => o.id === rule.operator)?.display_name ?? f.none;
      case "ROUTE":
        return rule.route ?? f.none;
      default:
        return f.none;
    }
  };

  async function handleDelete(id: string) {
    setDeletingId(id);
    try {
      await deleteCommissionRule(id);
      setRules((prev) => prev.filter((r) => r.id !== id));
      setConfirmId(null);
    } catch {
      /* keep the row */
    } finally {
      setDeletingId(null);
    }
  }

  async function handlePreview(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (tripId.trim() === "") return;
    setPreviewing(true);
    setPreviewError(false);
    setPreview(null);
    try {
      const result = await previewCommission(tripId.trim());
      setPreview(result);
    } catch {
      setPreviewError(true);
    } finally {
      setPreviewing(false);
    }
  }

  const heading = (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="font-headline-md text-headline-md tracking-tight text-on-surface">{f.title}</h1>
        <p className="mt-1 font-body-md text-body-md text-on-surface-variant">{f.subtitle}</p>
      </div>
      {load === "ready" && (
        <button
          type="button"
          onClick={() => setAdding(true)}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 font-label-lg text-label-lg text-on-primary shadow-sm transition-colors hover:bg-primary-container"
        >
          <span className="material-symbols-outlined text-[20px]">add</span>
          {f.addRule}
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
            <div key={i} className="h-20 animate-pulse rounded-2xl border border-outline-variant/40 bg-surface-container" />
          ))}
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
          <p className="mt-5 font-body-md text-body-md text-on-surface-variant">{f.loadError}</p>
          <button
            type="button"
            onClick={() => {
              setLoad("loading");
              setReloadKey((k) => k + 1);
            }}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-outline-variant/60 px-5 py-2.5 font-label-lg text-label-lg text-on-surface transition-colors hover:border-primary hover:text-primary"
          >
            <span className="material-symbols-outlined text-[18px]">refresh</span>
            {f.retry}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl">
      {heading}

      {rules.length === 0 ? (
        <div className="mt-6 rounded-3xl border border-dashed border-outline-variant/50 bg-surface px-6 py-16 text-center">
          <span className="flex mx-auto h-14 w-14 items-center justify-center rounded-2xl bg-surface-container text-primary">
            <span className="material-symbols-outlined text-[28px]">percent</span>
          </span>
          <p className="mt-4 font-body-md text-body-md text-on-surface-variant">{f.empty}</p>
        </div>
      ) : (
        <ul className="mt-6 space-y-3">
          {rules.map((rule) => (
            <li key={rule.id} className="rounded-2xl border border-outline-variant/40 bg-surface p-4 md:p-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface-container text-primary">
                  <span className="material-symbols-outlined text-[22px]">percent</span>
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-title-lg text-[16px] text-on-surface">{rule.percentage}%</p>
                    <span className="rounded-full bg-surface-container-low px-2.5 py-0.5 font-label-sm text-label-sm text-on-surface-variant">
                      {scopeLabel(rule.scope_type)}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-label-sm text-label-sm ${
                        rule.is_active
                          ? "bg-primary-fixed/60 text-on-primary-fixed-variant"
                          : "bg-surface-container text-on-surface-variant"
                      }`}
                    >
                      {rule.is_active ? f.active : f.inactive}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate font-body-sm text-body-sm text-on-surface-variant">
                    {f.target}: {targetLabel(rule)}
                    {rule.description ? ` · ${rule.description}` : ""}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setEditing(rule)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-outline-variant/60 px-3.5 py-1.5 font-label-sm text-label-sm text-on-surface-variant transition-colors hover:border-primary hover:text-primary"
                >
                  <span className="material-symbols-outlined text-[18px]">edit</span>
                  {f.edit}
                </button>
                {confirmId === rule.id ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleDelete(rule.id)}
                      disabled={deletingId === rule.id}
                      className="rounded-full bg-error px-3 py-1.5 font-label-sm text-label-sm text-on-primary disabled:opacity-60"
                    >
                      {f.yes}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmId(null)}
                      className="rounded-full border border-outline-variant/60 px-3 py-1.5 font-label-sm text-label-sm text-on-surface-variant"
                    >
                      {f.cancel}
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    aria-label={f.delete}
                    onClick={() => setConfirmId(rule.id)}
                    className="grid h-9 w-9 place-items-center rounded-full text-on-surface-variant transition-colors hover:bg-error/10 hover:text-error"
                  >
                    <span className="material-symbols-outlined text-[20px]">delete</span>
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* preview tool */}
      <div className="mt-8 rounded-2xl border border-outline-variant/40 bg-surface p-5 md:p-6">
        <h2 className="font-title-lg text-title-lg text-on-surface">{f.previewTitle}</h2>
        <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">{f.previewHint}</p>
        <form onSubmit={handlePreview} className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex-1">
            <label htmlFor="trip-id" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
              {f.tripId}
            </label>
            <input
              id="trip-id"
              value={tripId}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTripId(e.target.value)}
              placeholder="e9babc0c-…"
              className={inputClass}
            />
          </div>
          <button
            type="submit"
            disabled={previewing || tripId.trim() === ""}
            className="rounded-full bg-primary px-6 py-2.5 font-label-lg text-label-lg text-on-primary transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-60"
          >
            {previewing ? f.previewing : f.preview}
          </button>
        </form>

        {previewError && (
          <p className="mt-4 rounded-xl border border-error/30 bg-error/5 px-4 py-3 font-body-sm text-body-sm text-error">
            {f.previewError}
          </p>
        )}

        {preview && (
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-surface-container-low p-3">
              <p className="font-label-sm text-label-sm text-on-surface-variant">{f.ticketTotal}</p>
              <p className="mt-1 truncate font-title-lg text-[16px] text-on-surface">
                {preview.ticket_total} {preview.currency}
              </p>
            </div>
            <div className="rounded-xl bg-surface-container-low p-3">
              <p className="font-label-sm text-label-sm text-on-surface-variant">
                {f.commissionAmount} ({preview.commission_percentage}%)
              </p>
              <p className="mt-1 truncate font-title-lg text-[16px] text-primary">
                {preview.commission_amount} {preview.currency}
              </p>
            </div>
            <div className="rounded-xl bg-surface-container-low p-3">
              <p className="font-label-sm text-label-sm text-on-surface-variant">{f.operatorAmount}</p>
              <p className="mt-1 truncate font-title-lg text-[16px] text-on-surface">
                {preview.operator_amount} {preview.currency}
              </p>
            </div>
          </div>
        )}
      </div>

      {(adding || editing) && (
        <CommissionRuleModal
          rule={editing}
          countries={countries}
          vehicleTypes={vehicleTypes}
          operators={operators}
          onClose={() => {
            setAdding(false);
            setEditing(null);
          }}
          onSaved={(saved) => {
            setRules((prev) => {
              const exists = prev.some((r) => r.id === saved.id);
              return exists ? prev.map((r) => (r.id === saved.id ? saved : r)) : [saved, ...prev];
            });
            setAdding(false);
            setEditing(null);
          }}
        />
      )}
    </div>
  );
}