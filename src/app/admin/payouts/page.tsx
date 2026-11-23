"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { downloadCsv } from "@/lib/csv";
import { fmtDateTime, fmtMoney } from "@/lib/format";
import { usePagedList } from "@/lib/usePagedList";
import { Alert, Chip, EmptyState, ErrorState, ListSkeleton, PageHeader, useErrorMessage } from "@/components/ui";
import { FilterBar, SelectFilter } from "@/components/ui/filters";
import { btnSecondary, btnSmall, card } from "@/components/ui/styles";
import LoadMoreButton from "@/components/ui/LoadMoreButton";
import {
  fetchAllRows,
  listAdminPayouts,
  nextPage,
  retryPayout,
  type AdminPayout,
  type PayoutStatus,
} from "@/features/admin/api/backoffice.api";

const STATUSES: PayoutStatus[] = ["FAILED", "PENDING", "PROCESSING", "SUCCESS", "CANCELLED"];
const tone = (s: PayoutStatus) =>
  s === "SUCCESS" ? "success" : s === "FAILED" ? "danger" : s === "CANCELLED" ? "neutral" : "warning";

export default function AdminPayoutsPage() {
  const { t, locale } = useI18n();
  const p = t.admin.payouts;
  const errorMessage = useErrorMessage();
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const payouts = usePagedList(`payouts:${status}`, (signal) => listAdminPayouts({ status }, signal));

  async function retry(po: AdminPayout) {
    setBusy(po.id);
    setActionError(null);
    try {
      payouts.replace((r) => r.id === po.id, await retryPayout(po.id));
    } catch (err) {
      setActionError(errorMessage(err));
    } finally {
      setBusy(null);
    }
  }

  async function exportCsv() {
    const rows = await fetchAllRows<AdminPayout>(`/admin/payouts/${status ? `?status=${status}` : ""}`);
    downloadCsv(
      "easytrip-payouts.csv",
      ["reference", "booking", "operator", "status", "entitlement", "withheld", "sent", "currency", "destination", "attempts", "created_at", "paid_at", "failure_reason"],
      rows.map((r) => [r.reference, r.booking_reference, r.operator_name, r.status, r.entitlement, r.deducted_amount, r.amount, r.currency, r.destination, r.attempts, r.created_at, r.paid_at, r.failure_reason]),
    );
  }

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        title={p.title}
        subtitle={p.subtitle}
        action={
          <button type="button" onClick={exportCsv} className={btnSecondary}>
            <span className="material-symbols-outlined text-[18px]">download</span>
            {t.common.exportCsv}
          </button>
        }
      />
      <FilterBar>
        <SelectFilter
          id="f-status"
          label={p.status}
          value={status}
          onChange={setStatus}
          options={STATUSES.map((s) => ({ value: s, label: p[`status${s}`] }))}
        />
      </FilterBar>
      {actionError && (
        <div className="mt-4">
          <Alert>{actionError}</Alert>
        </div>
      )}
      {payouts.status === "loading" ? (
        <ListSkeleton />
      ) : payouts.status === "error" ? (
        <ErrorState error={payouts.error} onRetry={payouts.reload} />
      ) : payouts.items.length === 0 ? (
        <EmptyState icon="account_balance_wallet" text={p.empty} />
      ) : (
        <>
          <ul className="mt-6 space-y-3">
            {payouts.items.map((po) => (
              <li key={po.id} className={card}>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-title-lg text-[16px] text-on-surface">{po.operator_name}</p>
                      <Chip tone={tone(po.status)}>{p[`status${po.status}`]}</Chip>
                    </div>
                    <p className="truncate font-body-sm text-body-sm text-on-surface-variant">
                      {po.reference} · {po.booking_reference} · {po.destination ?? "—"} · {po.attempts} {p.attempts}
                      {po.release_after ? ` · ${p.releaseAfter} ${fmtDateTime(po.release_after, locale)}` : ""}
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {p.entitlement} {fmtMoney(po.entitlement, po.currency, locale)}
                      {Number(po.deducted_amount) > 0 ? ` · ${fmtMoney(po.deducted_amount, po.currency, locale)} ${p.withheld}` : ""}
                    </p>
                    {po.failure_reason && <p className="font-body-sm text-body-sm text-error">{po.failure_reason}</p>}
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <p className="font-title-lg text-[15px] text-on-surface">
                      {p.sent} {fmtMoney(po.amount, po.currency, locale)}
                    </p>
                    {po.status === "FAILED" && (
                      <button type="button" disabled={busy === po.id} onClick={() => retry(po)} className={btnSmall}>
                        <span className="material-symbols-outlined text-[18px]">replay</span>
                        {p.retry}
                      </button>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <LoadMoreButton next={payouts.next} fetchNext={(n) => nextPage<AdminPayout>(n)} onLoaded={payouts.append} />
        </>
      )}
    </div>
  );
}
