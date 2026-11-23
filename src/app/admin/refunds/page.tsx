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
  listAdminRefunds,
  nextPage,
  retryRefund,
  type AdminRefund,
  type RefundStatus,
} from "@/features/admin/api/backoffice.api";

const STATUSES: RefundStatus[] = ["FAILED", "PENDING", "PROCESSING", "SUCCESS"];
const tone = (s: RefundStatus) => (s === "SUCCESS" ? "success" : s === "FAILED" ? "danger" : "warning");

export default function AdminRefundsPage() {
  const { t, locale } = useI18n();
  const r = t.admin.refunds;
  const errorMessage = useErrorMessage();
  const [status, setStatus] = useState("");
  const [kind, setKind] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const refunds = usePagedList(`refunds:${status}:${kind}`, (signal) => listAdminRefunds({ status, kind }, signal));

  const statusLabel = (s: RefundStatus) =>
    s === "SUCCESS" ? r.statusSuccess : s === "FAILED" ? r.statusFailed : s === "PROCESSING" ? r.statusProcessing : r.statusPending;

  async function retry(rf: AdminRefund) {
    setBusy(rf.id);
    setActionError(null);
    try {
      refunds.replace((x) => x.id === rf.id, await retryRefund(rf.id));
    } catch (err) {
      setActionError(errorMessage(err));
    } finally {
      setBusy(null);
    }
  }

  async function exportCsv() {
    const params = new URLSearchParams();
    if (status) params.set("status", status);
    if (kind) params.set("kind", kind);
    const rows = await fetchAllRows<AdminRefund>(`/admin/refunds/?${params}`);
    downloadCsv(
      "easytrip-refunds.csv",
      ["reference", "kind", "status", "percentage", "refund_amount", "operator_clawback", "commission_returned", "currency", "reason", "created_at", "processed_at", "failure_reason"],
      rows.map((x) => [x.reference, x.kind, x.status, x.refund_percentage, x.refund_amount, x.operator_clawback, x.platform_adjustment, x.currency, x.reason, x.created_at, x.processed_at, x.failure_reason]),
    );
  }

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        title={r.title}
        subtitle={r.subtitle}
        action={
          <button type="button" onClick={exportCsv} className={btnSecondary}>
            <span className="material-symbols-outlined text-[18px]">download</span>
            {t.common.exportCsv}
          </button>
        }
      />
      <div className="mt-4">
        <Alert tone="info">{r.note}</Alert>
      </div>
      <FilterBar>
        <SelectFilter
          id="f-status"
          label={r.filterStatus}
          value={status}
          onChange={setStatus}
          allLabel={r.allStatuses}
          options={STATUSES.map((s) => ({ value: s, label: statusLabel(s) }))}
        />
        <SelectFilter
          id="f-kind"
          label={r.kind}
          value={kind}
          onChange={setKind}
          options={[
            { value: "CANCELLATION", label: r.kindCANCELLATION },
            { value: "UNFULFILLED_PAYMENT", label: r.kindUNFULFILLED_PAYMENT },
          ]}
        />
      </FilterBar>
      {actionError && (
        <div className="mt-4">
          <Alert>{actionError}</Alert>
        </div>
      )}
      {refunds.status === "loading" ? (
        <ListSkeleton />
      ) : refunds.status === "error" ? (
        <ErrorState error={refunds.error} onRetry={refunds.reload} />
      ) : refunds.items.length === 0 ? (
        <EmptyState icon="currency_exchange" text={status || kind ? r.emptyFiltered : r.empty} />
      ) : (
        <>
          <ul className="mt-6 space-y-3">
            {refunds.items.map((rf) => (
              <li key={rf.id} className={card}>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-title-lg text-[16px] text-on-surface">{rf.reference}</p>
                      <Chip tone={tone(rf.status)}>{statusLabel(rf.status)}</Chip>
                      <Chip tone={rf.kind === "UNFULFILLED_PAYMENT" ? "warning" : "neutral"}>{r[`kind${rf.kind}`]}</Chip>
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {rf.reason || r.noReason} · {r.requested} {fmtDateTime(rf.created_at, locale)}
                      {rf.processed_at ? ` · ${r.processed} ${fmtDateTime(rf.processed_at, locale)}` : ""}
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {r.clawback}: {fmtMoney(rf.operator_clawback, rf.currency, locale)} · {r.platformAdj}:{" "}
                      {fmtMoney(rf.platform_adjustment, rf.currency, locale)}
                    </p>
                    {rf.failure_reason && (
                      <p className="font-body-sm text-body-sm text-error">
                        {r.failure}: {rf.failure_reason}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <p className="font-title-lg text-[15px] text-on-surface">
                      {fmtMoney(rf.refund_amount, rf.currency, locale)}{" "}
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        ({Number(rf.refund_percentage)}% {r.percentage})
                      </span>
                    </p>
                    {rf.status === "FAILED" && (
                      <button type="button" disabled={busy === rf.id} onClick={() => retry(rf)} className={btnSmall}>
                        <span className="material-symbols-outlined text-[18px]">replay</span>
                        {r.retryNow}
                      </button>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <LoadMoreButton next={refunds.next} fetchNext={(n) => nextPage<AdminRefund>(n)} onLoaded={refunds.append} />
        </>
      )}
    </div>
  );
}
