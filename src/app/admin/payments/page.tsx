"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { downloadCsv } from "@/lib/csv";
import { fmtDateTime, fmtMoney } from "@/lib/format";
import { usePagedList } from "@/lib/usePagedList";
import { Chip, EmptyState, ErrorState, ListSkeleton, PageHeader } from "@/components/ui";
import { FilterBar, SearchFilter, SelectFilter } from "@/components/ui/filters";
import { btnSecondary, card } from "@/components/ui/styles";
import LoadMoreButton from "@/components/ui/LoadMoreButton";
import { fetchAllRows, listPayments, nextPage, type AdminPayment } from "@/features/admin/api/backoffice.api";

const STATUSES = ["SUCCESS", "PENDING", "FAILED", "INITIATED"] as const;
const tone = (s: AdminPayment["status"]) => (s === "SUCCESS" ? "success" : s === "FAILED" ? "danger" : "warning");

export default function AdminPaymentsPage() {
  const { t, locale } = useI18n();
  const p = t.admin.payments;
  const [status, setStatus] = useState("");
  const [q, setQ] = useState("");
  const payments = usePagedList(`payments:${status}:${q}`, (signal) => listPayments({ status, q }, signal));

  async function exportCsv() {
    const params = new URLSearchParams();
    if (status) params.set("status", status);
    if (q) params.set("q", q);
    const rows = await fetchAllRows<AdminPayment>(`/admin/payments/?${params}`);
    downloadCsv(
      "easytrip-payments.csv",
      ["reference", "booking", "status", "amount", "currency", "network", "msisdn", "provider_reference", "created_at", "processed_at", "failure_reason"],
      rows.map((r) => [r.reference, r.booking_reference, r.status, r.amount, r.currency, r.network, r.msisdn, r.provider_reference, r.created_at, r.processed_at, r.failure_reason]),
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
        <SearchFilter id="f-q" label={t.common.search} placeholder={p.searchPlaceholder} onSearch={setQ} />
      </FilterBar>
      {payments.status === "loading" ? (
        <ListSkeleton />
      ) : payments.status === "error" ? (
        <ErrorState error={payments.error} onRetry={payments.reload} />
      ) : payments.items.length === 0 ? (
        <EmptyState icon="payments" text={p.empty} />
      ) : (
        <>
          <ul className="mt-6 space-y-3">
            {payments.items.map((pay) => (
              <li key={pay.id} className={card}>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-title-lg text-[16px] text-on-surface">{pay.reference}</p>
                      <Chip tone={tone(pay.status)}>{p[`status${pay.status}`]}</Chip>
                    </div>
                    <p className="truncate font-body-sm text-body-sm text-on-surface-variant">
                      {p.booking} {pay.booking_reference} · {pay.network} {pay.msisdn} · {fmtDateTime(pay.created_at, locale)}
                    </p>
                    {pay.failure_reason && <p className="font-body-sm text-body-sm text-error">{pay.failure_reason}</p>}
                  </div>
                  <p className="font-title-lg text-[15px] text-on-surface">{fmtMoney(pay.amount, pay.currency, locale)}</p>
                </div>
              </li>
            ))}
          </ul>
          <LoadMoreButton next={payments.next} fetchNext={(n) => nextPage<AdminPayment>(n)} onLoaded={payments.append} />
        </>
      )}
    </div>
  );
}
