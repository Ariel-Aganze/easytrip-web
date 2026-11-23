"use client";

import { useI18n } from "@/i18n/I18nProvider";
import { fmtDateTime, fmtMoney } from "@/lib/format";
import { useLoader } from "@/lib/useLoader";
import { Chip, EmptyState, ErrorState, ListSkeleton, PageHeader } from "@/components/ui";
import { btnSecondary, card } from "@/components/ui/styles";
import { getReconciliation, type ReconciliationRow } from "@/features/admin/api/backoffice.api";

export default function AdminReconciliationPage() {
  const { t, locale } = useI18n();
  const r = t.admin.reconciliation;
  const report = useLoader("reconciliation", (signal) => getReconciliation(signal));

  const lines: { key: keyof ReconciliationRow; label: string; sign?: string; strong?: boolean }[] = [
    { key: "collected", label: r.collected },
    { key: "refunded", label: r.refunded, sign: "−" },
    { key: "paid_out", label: r.paidOut, sign: "−" },
    { key: "held", label: r.held, strong: true },
    { key: "refunds_owed", label: r.refundsOwed, sign: "−" },
    { key: "payouts_owed", label: r.payoutsOwed, sign: "−" },
    { key: "operator_debt", label: r.operatorDebt, sign: "+" },
    { key: "revenue_by_cash_flow", label: r.byCash, strong: true },
    { key: "revenue_by_bookings", label: r.byBookings, strong: true },
    { key: "difference", label: r.difference },
  ];
  const anomalyLabel = (key: string) => (r as Record<string, string>)[`anomaly_${key}`] ?? key;
  const data = report.data;

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        title={r.title}
        subtitle={r.subtitle}
        action={
          <button type="button" onClick={report.reload} className={btnSecondary}>
            <span className="material-symbols-outlined text-[18px]">refresh</span>
            {t.common.retry}
          </button>
        }
      />
      {report.status === "loading" && !data ? (
        <ListSkeleton rows={2} height="h-64" />
      ) : report.status === "error" ? (
        <ErrorState error={report.error} onRetry={report.reload} />
      ) : !data ? null : (
        <>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Chip tone={data.balanced ? "success" : "danger"}>{data.balanced ? r.balanced : r.unbalanced}</Chip>
            <span className="font-body-sm text-body-sm text-on-surface-variant">
              {r.generated} {fmtDateTime(data.generated_at, locale)}
            </span>
          </div>
          {data.totals.length === 0 ? (
            <EmptyState icon="balance" text={r.empty} />
          ) : (
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              {data.totals.map((row) => (
                <section key={row.currency} className={card} aria-label={row.currency}>
                  <div className="flex items-center justify-between">
                    <h2 className="font-title-lg text-title-lg text-on-surface">{row.currency}</h2>
                    <Chip tone={row.balanced ? "success" : "danger"}>{row.balanced ? r.balanced : r.unbalanced}</Chip>
                  </div>
                  <dl className="mt-3 divide-y divide-outline-variant/30">
                    {lines.map((line) => (
                      <div key={line.key} className="flex items-center justify-between py-2">
                        <dt className={`font-body-sm text-body-sm ${line.strong ? "text-on-surface" : "text-on-surface-variant"}`}>
                          {line.sign ? `${line.sign} ` : ""}
                          {line.label}
                        </dt>
                        <dd
                          className={`font-body-md text-body-md ${line.strong ? "font-semibold text-on-surface" : "text-on-surface"} ${
                            line.key === "difference" && !row.balanced ? "text-error" : ""
                          }`}
                        >
                          {fmtMoney(String(row[line.key]), row.currency, locale)}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </section>
              ))}
            </div>
          )}

          <h2 className="mt-8 font-title-lg text-title-lg text-on-surface">{r.anomalies}</h2>
          {Object.values(data.anomalies).every((v) => v.length === 0) ? (
            <p className="mt-2 font-body-md text-body-md text-on-surface-variant">{r.noAnomalies}</p>
          ) : (
            <ul className="mt-3 space-y-3">
              {Object.entries(data.anomalies)
                .filter(([, refs]) => refs.length)
                .map(([key, refs]) => (
                  <li key={key} className={card}>
                    <p className="font-label-lg text-label-lg text-error">
                      {anomalyLabel(key)} ({refs.length})
                    </p>
                    <p className="mt-1 break-words font-body-sm text-body-sm text-on-surface-variant">{refs.join(", ")}</p>
                  </li>
                ))}
            </ul>
          )}
        </>
      )}
    </div>
  );
}
