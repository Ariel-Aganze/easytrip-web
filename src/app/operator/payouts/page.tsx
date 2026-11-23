"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import LoadMoreButton from "@/components/ui/LoadMoreButton";
import { ApiError } from "@/lib/api-client";
import { inputClass } from "@/features/auth/fieldStyles";
import { getMyOperator } from "@/features/operator/api/operators.api";
import { getEarnings, listPayouts, listPayoutsNext } from "@/features/finance/api/finance.api";
import type { EarningsByCurrency, Payout, PayoutStatus } from "@/features/finance/types";

type Load = "loading" | "ready" | "setup" | "error";

const PAYOUT_STATUSES: PayoutStatus[] = ["PENDING", "PROCESSING", "SUCCESS", "FAILED", "CANCELLED"];

const statusChip: Record<PayoutStatus, string> = {
  PENDING: "bg-secondary-fixed text-on-secondary-fixed",
  PROCESSING: "bg-primary-fixed/40 text-on-primary-fixed-variant",
  SUCCESS: "bg-primary-fixed/60 text-on-primary-fixed-variant",
  FAILED: "bg-error/10 text-error",
  CANCELLED: "bg-surface-container-high text-on-surface-variant",
};

export default function OperatorPayoutsPage() {
  const { t, locale } = useI18n();
  const p = t.operator.payouts;

  const [load, setLoad] = useState<Load>("loading");
  const [earnings, setEarnings] = useState<EarningsByCurrency[]>([]);
  const [payouts, setPayouts] = useState<Payout[]>([]);
  const [payoutsNext, setPayoutsNext] = useState<string | null>(null);
  const [payoutsLoading, setPayoutsLoading] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);
  const [filterStatus, setFilterStatus] = useState<"" | PayoutStatus>("");

    useEffect(() => {
    const controller = new AbortController();
    let active = true;

    getMyOperator(controller.signal)
      .then(
        // Operator exists → try to load earnings. A failure here (e.g. the
        // earnings endpoint isn't built yet) is an earnings problem, NOT a
        // "not set up" state, so it must never fall through to `setup`.
        () =>
          getEarnings(controller.signal)
            .then((rows) => {
              if (!active) return;
              setEarnings(rows);
              setLoad("ready");
            })
            .catch(() => {
              if (!active) return;
              setEarnings([]);
              setLoad("ready");
            }),
        // Only a 404 from getMyOperator means the operator profile is missing.
        (err) => {
          if (!active) return;
          if (err instanceof ApiError && err.status === 404) setLoad("setup");
          else setLoad("error");
        },
      );

    return () => {
      active = false;
      controller.abort();
    };
  }, [reloadKey]);

  useEffect(() => {
    if (load !== "ready") return;
    const controller = new AbortController();
    let active = true;

    listPayouts({ status: filterStatus || undefined }, controller.signal)
      .then((page) => {
        if (!active) return;
        setPayouts(page.items);
        setPayoutsNext(page.next);
        setPayoutsLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setPayouts([]);
        setPayoutsLoading(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [load, filterStatus]);

  const statusLabel = (st: PayoutStatus) =>
    st === "SUCCESS"
      ? p.statusPaid
      : st === "PROCESSING"
        ? p.statusProcessing
        : st === "PENDING"
          ? p.statusPending
          : st === "CANCELLED"
            ? p.statusCancelled
            : p.statusFailed;

  const fmtDate = (iso: string) =>
    new Date(iso).toLocaleDateString(locale === "fr" ? "fr-FR" : "en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const heading = (
    <div>
      <h1 className="font-headline-md text-headline-md tracking-tight text-on-surface">{p.title}</h1>
      <p className="mt-1 font-body-md text-body-md text-on-surface-variant">{p.subtitle}</p>
    </div>
  );

  if (load === "loading") {
    return (
      <div className="mx-auto max-w-5xl">
        {heading}
        <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-24 animate-pulse rounded-2xl border border-outline-variant/40 bg-surface-container" />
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
            <span className="material-symbols-outlined text-[28px]">account_balance_wallet</span>
          </span>
          <h2 className="mt-5 font-title-lg text-title-lg text-on-surface">{p.setupTitle}</h2>
          <p className="mt-1 max-w-sm font-body-md text-body-md text-on-surface-variant">{p.setupText}</p>
          <Link
            href="/operator/settings"
            className="mt-6 rounded-full bg-primary px-5 py-2.5 font-label-lg text-label-lg text-on-primary transition-colors hover:bg-primary-container"
          >
            {p.goToSettings}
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
            <span className="material-symbols-outlined text-[28px]">error</span>
          </span>
          <p className="mt-5 font-body-md text-body-md text-on-surface-variant">{p.loadError}</p>
          <button
            type="button"
            onClick={() => {
              setLoad("loading");
              setPayoutsLoading(true);
              setReloadKey((k) => k + 1);
            }}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-outline-variant/60 px-5 py-2.5 font-label-lg text-label-lg text-on-surface transition-colors hover:border-primary hover:text-primary"
          >
            <span className="material-symbols-outlined text-[18px]">refresh</span>
            {p.retry}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl">
      {heading}

      {/* earnings summary */}
      <h2 className="mt-6 font-title-lg text-title-lg text-on-surface">{p.earningsTitle}</h2>
      {earnings.length === 0 ? (
        <p className="mt-3 rounded-2xl border border-dashed border-outline-variant/50 bg-surface px-5 py-8 text-center font-body-md text-body-md text-on-surface-variant">
          {p.noEarnings}
        </p>
      ) : (
        <div className="mt-3 space-y-4">
          {earnings.map((e) => (
            <div key={e.currency} className="rounded-2xl border border-outline-variant/40 bg-surface p-4 md:p-5">
              <p className="font-label-md text-label-md text-on-surface-variant">{e.currency}</p>
              <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
                <Stat label={p.gross} value={`${e.gross} ${e.currency}`} />
                <Stat label={p.commission} value={`− ${e.commission} ${e.currency}`} />
                <Stat label={p.net} value={`${e.net} ${e.currency}`} emphasis />
                <Stat label={p.pending} value={`${e.pending} ${e.currency}`} />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* payout history */}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="font-title-lg text-title-lg text-on-surface">{p.historyTitle}</h2>
        <div className="sm:w-56">
          <label htmlFor="filter-status" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
            {p.filterStatus}
          </label>
          <select
            id="filter-status"
            value={filterStatus}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
              setPayoutsLoading(true);
              setFilterStatus(e.target.value as "" | PayoutStatus);
            }}
            className={inputClass}
          >
            <option value="">{p.allStatuses}</option>
            {PAYOUT_STATUSES.map((st) => (
              <option key={st} value={st}>
                {statusLabel(st)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {payoutsLoading ? (
        <div className="mt-4 space-y-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-16 animate-pulse rounded-2xl border border-outline-variant/40 bg-surface-container" />
          ))}
        </div>
      ) : payouts.length === 0 ? (
        <div className="mt-4 rounded-3xl border border-dashed border-outline-variant/50 bg-surface px-6 py-16 text-center">
          <span className="flex mx-auto h-14 w-14 items-center justify-center rounded-2xl bg-surface-container text-primary">
            <span className="material-symbols-outlined text-[28px]">payments</span>
          </span>
          <p className="mt-4 font-body-md text-body-md text-on-surface-variant">
            {filterStatus ? p.emptyFiltered : p.empty}
          </p>
        </div>
      ) : (
        <ul className="mt-4 space-y-3">
          {payouts.map((po) => (
            <li key={po.id} className="rounded-2xl border border-outline-variant/40 bg-surface p-4 md:p-5">
              <div className="flex flex-wrap items-start gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface-container text-primary">
                  <span className="material-symbols-outlined text-[22px]">payments</span>
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="truncate font-title-lg text-[16px] text-on-surface">
                      {po.amount} {po.currency}
                    </p>
                    <span className={`shrink-0 rounded-full px-2.5 py-0.5 font-label-sm text-label-sm ${statusChip[po.status]}`}>
                      {statusLabel(po.status)}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate font-body-sm text-body-sm text-on-surface-variant">
                    {po.reference}
                    {po.booking_reference ? ` · ${p.booking} ${po.booking_reference}` : ""}
                  </p>
                  <p className="mt-0.5 truncate font-body-sm text-body-sm text-on-surface-variant">
                    {p.destination} {po.destination ?? p.noDestination} ·{" "}
                    {po.paid_at ? `${p.paidOn} ${fmtDate(po.paid_at)}` : `${p.requested} ${fmtDate(po.created_at)}`}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
      {load === "ready" && !payoutsLoading && (
        <LoadMoreButton
          next={payoutsNext}
          fetchNext={listPayoutsNext}
          onLoaded={(page) => {
            setPayouts((prev) => [...prev, ...page.items]);
            setPayoutsNext(page.next);
          }}
        />
      )}
    </div>
  );
}

function Stat({ label, value, emphasis }: { label: string; value: string; emphasis?: boolean }) {
  return (
    <div className="rounded-xl bg-surface-container-low p-3">
      <p className="font-label-sm text-label-sm text-on-surface-variant">{label}</p>
      <p className={`mt-1 truncate font-title-lg text-[16px] ${emphasis ? "text-primary" : "text-on-surface"}`}>{value}</p>
    </div>
  );
}