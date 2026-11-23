"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { ApiError } from "@/lib/api-client";
import { useLoader } from "@/lib/useLoader";
import { inputClass } from "@/features/auth/fieldStyles";
import { Alert, Chip, ErrorState, ListSkeleton, useErrorMessage } from "@/components/ui";
import { btnPrimary, btnSecondary, btnSmall } from "@/components/ui/styles";
import {
  getCancellationPolicy,
  resetCancellationPolicy,
  saveCancellationPolicy,
  type CancellationPolicy,
  type PolicyTier,
} from "@/features/operator/policy";

type Row = { hours: string; percent: string };

const toRows = (tiers: PolicyTier[]): Row[] =>
  tiers.map((t) => ({ hours: String(t.min_hours_before), percent: String(Number(t.refund_percentage)) }));

/** Settings card: the refund tiers customers get when they cancel (SRS §20). */
export default function CancellationPolicyCard() {
  const { t } = useI18n();
  const c = t.operator.policy;
  const errorMessage = useErrorMessage();
  const policy = useLoader("policy", (signal) => getCancellationPolicy(signal));
  const [rows, setRows] = useState<Row[] | null>(null); // non-null while editing
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  function startEditing(current: CancellationPolicy) {
    setRows(current.tiers.length ? toRows(current.tiers) : [{ hours: "24", percent: "100" }, { hours: "0", percent: "0" }]);
    setName(current.is_default || !current.name ? c.defaultName : current.name);
    setError(null);
    setSaved(false);
  }

  async function save() {
    if (!rows) return;
    setSaving(true);
    setError(null);
    try {
      const result = await saveCancellationPolicy({
        name: name.trim() || c.defaultName,
        tiers: rows.map((r) => ({ min_hours_before: Number(r.hours), refund_percentage: r.percent })),
      });
      policy.setData(() => result);
      setRows(null);
      setSaved(true);
    } catch (err) {
      setError(
        err instanceof ApiError && err.fieldErrors.tiers ? err.fieldErrors.tiers : errorMessage(err),
      );
    } finally {
      setSaving(false);
    }
  }

  async function reset() {
    if (!window.confirm(c.resetConfirm)) return;
    try {
      await resetCancellationPolicy();
      policy.reload();
      setSaved(true);
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  const tierText = (tier: PolicyTier) =>
    c.tierText
      .replace("{hours}", String(tier.min_hours_before))
      .replace("{percent}", String(Number(tier.refund_percentage)));

  return (
    <div className="rounded-2xl border border-outline-variant/40 bg-surface p-5 md:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-title-lg text-title-lg text-on-surface">{c.title}</h2>
          <p className="mt-1 font-body-md text-body-md text-on-surface-variant">{c.subtitle}</p>
        </div>
        {policy.data && <Chip tone={policy.data.is_default ? "neutral" : "info"}>{policy.data.is_default ? c.usingDefault : c.usingOwn}</Chip>}
      </div>

      {saved && !rows && (
        <div className="mt-4">
          <Alert tone="success">{c.saved}</Alert>
        </div>
      )}
      {error && (
        <div className="mt-4">
          <Alert>{error}</Alert>
        </div>
      )}

      {policy.status === "loading" && !policy.data ? (
        <ListSkeleton rows={2} height="h-12" />
      ) : policy.status === "error" ? (
        <ErrorState error={policy.error} onRetry={policy.reload} />
      ) : rows ? (
        <div className="mt-5 space-y-3">
          <label htmlFor="policy-name" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
            {c.name}
          </label>
          <input id="policy-name" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
          <p className="pt-2 font-body-sm text-body-sm text-on-surface-variant">{c.tiersHint}</p>
          {rows.map((row, i) => (
            <div key={i} className="flex flex-wrap items-end gap-3">
              <div className="w-36">
                <label htmlFor={`tier-hours-${i}`} className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
                  {c.hoursBefore}
                </label>
                <input
                  id={`tier-hours-${i}`}
                  type="number"
                  min={0}
                  value={row.hours}
                  onChange={(e) => setRows(rows.map((r, j) => (j === i ? { ...r, hours: e.target.value } : r)))}
                  className={inputClass}
                />
              </div>
              <div className="w-36">
                <label htmlFor={`tier-percent-${i}`} className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
                  {c.refundPercent}
                </label>
                <input
                  id={`tier-percent-${i}`}
                  type="number"
                  min={0}
                  max={100}
                  step="0.01"
                  value={row.percent}
                  onChange={(e) => setRows(rows.map((r, j) => (j === i ? { ...r, percent: e.target.value } : r)))}
                  className={inputClass}
                />
              </div>
              <button
                type="button"
                aria-label={c.removeTier}
                disabled={rows.length === 1}
                onClick={() => setRows(rows.filter((_, j) => j !== i))}
                className={btnSmall}
              >
                <span className="material-symbols-outlined text-[18px]">delete</span>
              </button>
            </div>
          ))}
          <button type="button" onClick={() => setRows([...rows, { hours: "", percent: "" }])} className={btnSmall}>
            <span className="material-symbols-outlined text-[18px]">add</span>
            {c.addTier}
          </button>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={() => setRows(null)} className={btnSecondary}>
              {t.common.cancel}
            </button>
            <button type="button" onClick={save} disabled={saving} className={btnPrimary}>
              {saving ? t.common.saving : c.save}
            </button>
          </div>
        </div>
      ) : policy.data ? (
        <div className="mt-5">
          <ul className="space-y-2">
            {policy.data.tiers.map((tier) => (
              <li key={tier.min_hours_before} className="flex items-center gap-3 rounded-xl bg-surface-container-low px-4 py-3">
                <span className="material-symbols-outlined text-[20px] text-primary">schedule</span>
                <span className="font-body-md text-body-md text-on-surface">{tierText(tier)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" onClick={() => policy.data && startEditing(policy.data)} className={btnSecondary}>
              <span className="material-symbols-outlined text-[18px]">edit</span>
              {policy.data.is_default ? c.customize : c.edit}
            </button>
            {!policy.data.is_default && (
              <button type="button" onClick={reset} className={btnSecondary}>
                {c.reset}
              </button>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
