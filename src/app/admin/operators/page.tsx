"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { inputClass } from "@/features/auth/fieldStyles";
import { listAdminOperators } from "@/features/admin/api/operators.api";
import type { AdminOperator, AdminOperatorStatus } from "@/features/admin/operators.types";
import OperatorReviewModal from "@/features/admin/components/OperatorReviewModal";

type Load = "loading" | "ready" | "error";

const STATUSES: AdminOperatorStatus[] = ["PENDING", "APPROVED", "REJECTED", "SUSPENDED", "DRAFT"];

const statusChip: Record<AdminOperatorStatus, string> = {
  DRAFT: "bg-surface-container text-on-surface-variant",
  PENDING: "bg-secondary-fixed text-on-secondary-fixed",
  APPROVED: "bg-primary-fixed/60 text-on-primary-fixed-variant",
  REJECTED: "bg-error/10 text-error",
  SUSPENDED: "bg-error/10 text-error",
};

export default function AdminOperatorsPage() {
  const { t, locale } = useI18n();
  const a = t.admin.operators;

  const [load, setLoad] = useState<Load>("loading");
  const [operators, setOperators] = useState<AdminOperator[]>([]);
  const [reloadKey, setReloadKey] = useState(0);
  const [filterStatus, setFilterStatus] = useState<"" | AdminOperatorStatus>("");
  const [reviewId, setReviewId] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    listAdminOperators({ status: filterStatus || undefined }, controller.signal)
      .then((rows) => {
        if (!active) return;
        setOperators(rows);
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
  }, [filterStatus, reloadKey]);

  const statusLabel = (st: AdminOperatorStatus) =>
    st === "APPROVED"
      ? a.statusApproved
      : st === "PENDING"
        ? a.statusPending
        : st === "REJECTED"
          ? a.statusRejected
          : st === "SUSPENDED"
            ? a.statusSuspended
            : a.statusDraft;

  const fmtDate = (iso: string) =>
    new Date(iso).toLocaleDateString(locale === "fr" ? "fr-FR" : "en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const heading = (
    <div>
      <h1 className="font-headline-md text-headline-md tracking-tight text-on-surface">{a.title}</h1>
      <p className="mt-1 font-body-md text-body-md text-on-surface-variant">{a.subtitle}</p>
    </div>
  );

  return (
    <div className="mx-auto max-w-5xl">
      {heading}

      {/* filter */}
      <div className="mt-6 sm:w-64">
        <label htmlFor="filter-status" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
          {a.filterStatus}
        </label>
        <select
          id="filter-status"
          value={filterStatus}
          onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
            setLoad("loading");
            setFilterStatus(e.target.value as "" | AdminOperatorStatus);
          }}
          className={inputClass}
        >
          <option value="">{a.allStatuses}</option>
          {STATUSES.map((st) => (
            <option key={st} value={st}>
              {statusLabel(st)}
            </option>
          ))}
        </select>
      </div>

      {load === "loading" ? (
        <div className="mt-6 space-y-3">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-20 animate-pulse rounded-2xl border border-outline-variant/40 bg-surface-container" />
          ))}
        </div>
      ) : load === "error" ? (
        <div className="mt-6 flex flex-col items-center rounded-2xl border border-outline-variant/40 bg-surface p-10 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-error/10 text-error">
            <span className="material-symbols-outlined text-[28px]">error</span>
          </span>
          <p className="mt-5 font-body-md text-body-md text-on-surface-variant">{a.loadError}</p>
          <button
            type="button"
            onClick={() => {
              setLoad("loading");
              setReloadKey((k) => k + 1);
            }}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-outline-variant/60 px-5 py-2.5 font-label-lg text-label-lg text-on-surface transition-colors hover:border-primary hover:text-primary"
          >
            <span className="material-symbols-outlined text-[18px]">refresh</span>
            {a.retry}
          </button>
        </div>
      ) : operators.length === 0 ? (
        <div className="mt-6 rounded-3xl border border-dashed border-outline-variant/50 bg-surface px-6 py-16 text-center">
          <span className="flex mx-auto h-14 w-14 items-center justify-center rounded-2xl bg-surface-container text-primary">
            <span className="material-symbols-outlined text-[28px]">store</span>
          </span>
          <p className="mt-4 font-body-md text-body-md text-on-surface-variant">
            {filterStatus ? a.emptyFiltered : a.empty}
          </p>
        </div>
      ) : (
        <ul className="mt-6 space-y-3">
          {operators.map((op) => (
            <li key={op.id} className="rounded-2xl border border-outline-variant/40 bg-surface p-4 md:p-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface-container text-primary">
                  <span className="material-symbols-outlined text-[22px]">
                    {op.operator_type === "COMPANY" ? "business" : "person"}
                  </span>
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="truncate font-title-lg text-[16px] text-on-surface">{op.display_name}</p>
                    <span className={`shrink-0 rounded-full px-2.5 py-0.5 font-label-sm text-label-sm ${statusChip[op.status]}`}>
                      {statusLabel(op.status)}
                    </span>
                  </div>
                  <p className="truncate font-body-sm text-body-sm text-on-surface-variant">
                    {op.legal_name} · {op.country} ·{" "}
                    {op.submitted_at
                      ? `${a.submitted} ${fmtDate(op.submitted_at)}`
                      : `${a.registered} ${fmtDate(op.created_at)}`}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setReviewId(op.id)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-outline-variant/60 px-4 py-2 font-label-md text-label-md text-on-surface-variant transition-colors hover:border-primary hover:text-primary"
                >
                  <span className="material-symbols-outlined text-[18px]">fact_check</span>
                  {a.review}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {reviewId && (
        <OperatorReviewModal
          key={reviewId}
          operatorId={reviewId}
          onClose={() => setReviewId(null)}
          onUpdated={(updated) =>
            setOperators((prev) => prev.map((x) => (x.id === updated.id ? updated : x)))
          }
        />
      )}
    </div>
  );
}