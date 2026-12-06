"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { ApiError } from "@/lib/api-client";
import { inputClass } from "@/features/auth/fieldStyles";
import { createCommissionRule, updateCommissionRule } from "@/features/admin/api/commission.api";
import type { CommissionRule, CommissionScope } from "@/features/admin/commission.types";
import type { Country } from "@/features/geo/types";
import type { VehicleType } from "@/features/fleet/types";
import type { AdminOperator } from "@/features/admin/operators.types";

const SCOPES: CommissionScope[] = ["GLOBAL", "COUNTRY", "VEHICLE_TYPE", "OPERATOR", "ROUTE"];

export default function CommissionRuleModal({
  rule,
  countries,
  vehicleTypes,
  operators,
  onClose,
  onSaved,
}: {
  rule: CommissionRule | null;
  countries: Country[];
  vehicleTypes: VehicleType[];
  operators: AdminOperator[];
  onClose: () => void;
  onSaved: (rule: CommissionRule) => void;
}) {
  const { t } = useI18n();
  const f = t.admin.finance;

  const [scope, setScope] = useState<CommissionScope>(rule?.scope_type ?? "GLOBAL");
  const [country, setCountry] = useState(rule?.country ?? "");
  const [vehicleType, setVehicleType] = useState(rule?.vehicle_type ?? "");
  const [operator, setOperator] = useState(rule?.operator ?? "");
  const [route, setRoute] = useState(rule?.route ?? "");
  const [percentage, setPercentage] = useState(rule?.percentage ?? "");
  const [description, setDescription] = useState(rule?.description ?? "");
  const [isActive, setIsActive] = useState(rule?.is_active ?? true);

  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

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

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setFieldErrors({});
    setSaving(true);

    const input = {
      scope_type: scope,
      percentage,
      description,
      is_active: isActive,
      country: scope === "COUNTRY" ? country : null,
      vehicle_type: scope === "VEHICLE_TYPE" ? vehicleType : null,
      operator: scope === "OPERATOR" ? operator : null,
      route: scope === "ROUTE" ? route.trim() : null,
    };

    try {
      const saved = rule ? await updateCommissionRule(rule.id, input) : await createCommissionRule(input);
      onSaved(saved);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.fieldErrors && Object.keys(err.fieldErrors).length ? null : err.message || f.formError);
        setFieldErrors(err.fieldErrors);
      } else {
        setError(f.formError);
      }
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center" role="dialog" aria-modal="true">
      <button type="button" aria-label={f.cancel} onClick={onClose} className="absolute inset-0 bg-inverse-surface/40" />
      <div className="relative z-10 max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-surface p-6 shadow-xl sm:rounded-3xl md:p-8">
        <div className="flex items-center justify-between">
          <h2 className="font-headline-md text-headline-md tracking-tight text-on-surface">
            {rule ? f.editTitle : f.addTitle}
          </h2>
          <button
            type="button"
            aria-label={f.cancel}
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
          {/* scope */}
          <div>
            <label htmlFor="scope" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
              {f.scope}
            </label>
            <select
              id="scope"
              value={scope}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setScope(e.target.value as CommissionScope)}
              className={inputClass}
            >
              {SCOPES.map((sc) => (
                <option key={sc} value={sc}>
                  {scopeLabel(sc)}
                </option>
              ))}
            </select>
            {fieldErrors.scope_type && (
              <p className="mt-1 font-body-sm text-body-sm text-error">{fieldErrors.scope_type}</p>
            )}
          </div>

          {/* scope target */}
          {scope === "COUNTRY" && (
            <div>
              <label htmlFor="country" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
                {f.country}
              </label>
              <select
                id="country"
                required
                value={country}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setCountry(e.target.value)}
                className={inputClass}
              >
                <option value="" disabled>
                  {f.selectCountry}
                </option>
                {countries.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.name}
                  </option>
                ))}
              </select>
              {fieldErrors.country && <p className="mt-1 font-body-sm text-body-sm text-error">{fieldErrors.country}</p>}
            </div>
          )}

          {scope === "VEHICLE_TYPE" && (
            <div>
              <label htmlFor="vehicle-type" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
                {f.vehicleType}
              </label>
              <select
                id="vehicle-type"
                required
                value={vehicleType}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setVehicleType(e.target.value)}
                className={inputClass}
              >
                <option value="" disabled>
                  {f.selectVehicleType}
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
          )}

          {scope === "OPERATOR" && (
            <div>
              <label htmlFor="operator" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
                {f.operator}
              </label>
              <select
                id="operator"
                required
                value={operator}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setOperator(e.target.value)}
                className={inputClass}
              >
                <option value="" disabled>
                  {f.selectOperator}
                </option>
                {operators.map((op) => (
                  <option key={op.id} value={op.id}>
                    {op.display_name}
                  </option>
                ))}
              </select>
              {fieldErrors.operator && <p className="mt-1 font-body-sm text-body-sm text-error">{fieldErrors.operator}</p>}
            </div>
          )}

          {scope === "ROUTE" && (
            <div>
              <label htmlFor="route" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
                {f.route}
              </label>
              <input
                id="route"
                required
                value={route}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setRoute(e.target.value)}
                placeholder="e9babc0c-…"
                className={inputClass}
              />
              <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">{f.routeHint}</p>
              {fieldErrors.route && <p className="mt-1 font-body-sm text-body-sm text-error">{fieldErrors.route}</p>}
            </div>
          )}

          {/* percentage */}
          <div>
            <label htmlFor="percentage" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
              {f.percentageLabel}
            </label>
            <input
              id="percentage"
              type="number"
              min={0}
              max={100}
              step="0.01"
              required
              value={percentage}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPercentage(e.target.value)}
              placeholder="10.00"
              className={inputClass}
            />
            <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">{f.percentageHint}</p>
            {fieldErrors.percentage && (
              <p className="mt-1 font-body-sm text-body-sm text-error">{fieldErrors.percentage}</p>
            )}
          </div>

          {/* description */}
          <div>
            <label htmlFor="description" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
              {f.description} <span className="text-outline">{f.descriptionOptional}</span>
            </label>
            <input
              id="description"
              value={description}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDescription(e.target.value)}
              className={inputClass}
            />
          </div>

          {/* active */}
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setIsActive(e.target.checked)}
              className="h-4 w-4 rounded border-outline-variant text-primary"
            />
            <span className="font-body-md text-body-md text-on-surface">{f.activeLabel}</span>
          </label>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-outline-variant/60 px-5 py-2.5 font-label-lg text-label-lg text-on-surface transition-colors hover:border-primary hover:text-primary"
            >
              {f.cancel}
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-full bg-primary px-6 py-2.5 font-label-lg text-label-lg text-on-primary transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? f.saving : f.save}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}