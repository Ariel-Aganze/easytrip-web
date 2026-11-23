"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { getAdminDashboard } from "@/features/admin/api/admin.api";
import type { AdminDashboard, AdminPayoutBucket, MoneyByCurrency } from "@/features/admin/types";

type Load = "loading" | "ready" | "error";

function intlLocale(locale: string): string {
  return locale === "fr" ? "fr-FR" : "en-US";
}

/** "20.00 USD · 1,000 RWF", or "—" when nothing. */
function fmtMoney(map: MoneyByCurrency | undefined, locale: string, none: string): string {
  const entries = Object.entries(map ?? {}).filter(([, v]) => Number(v) > 0);
  if (entries.length === 0) return none;
  const l = intlLocale(locale);
  return entries
    .map(([cur, amt]) => `${Number(amt).toLocaleString(l, { minimumFractionDigits: 0 })} ${cur}`)
    .join(" · ");
}

export default function AdminOverviewPage() {
  const { t, locale } = useI18n();
  const o = t.admin.overview;

  const [load, setLoad] = useState<Load>("loading");
  const [data, setData] = useState<AdminDashboard | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    getAdminDashboard(controller.signal)
      .then((d) => {
        if (!active) return;
        setData(d);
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

  const heading = (
    <div>
      <h1 className="font-headline-md text-headline-md tracking-tight text-on-surface">{o.title}</h1>
      <p className="mt-1 font-body-md text-body-md text-on-surface-variant">{o.subtitle}</p>
    </div>
  );

  if (load === "loading") {
    return (
      <div className="mx-auto max-w-6xl">
        {heading}
        <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-28 animate-pulse rounded-2xl border border-outline-variant/40 bg-surface-container" />
          ))}
        </div>
      </div>
    );
  }

  if (load === "error" || !data) {
    return (
      <div className="mx-auto max-w-6xl">
        {heading}
        <div className="mt-6 flex flex-col items-center rounded-2xl border border-outline-variant/40 bg-surface p-10 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-error/10 text-error">
            <span className="material-symbols-outlined text-[28px]">error</span>
          </span>
          <p className="mt-5 font-body-md text-body-md text-on-surface-variant">{o.loadError}</p>
          <button
            type="button"
            onClick={() => {
              setLoad("loading");
              setReloadKey((k) => k + 1);
            }}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-outline-variant/60 px-5 py-2.5 font-label-lg text-label-lg text-on-surface transition-colors hover:border-primary hover:text-primary"
          >
            <span className="material-symbols-outlined text-[18px]">refresh</span>
            {o.retry}
          </button>
        </div>
      </div>
    );
  }

  // Defensive reads — the backend always sends these, but never crash on a partial payload.
  const ops = data.operators ?? { total: 0, pending: 0, approved: 0, suspended: 0 };
  const trips = data.trips ?? { published_upcoming: 0 };
  const bookings = data.bookings ?? { confirmed: 0, today: 0 };
  const finance = data.finance ?? {
    gross_volume_by_currency: {},
    platform_commission_by_currency: {},
    operator_net_by_currency: {},
    refunds_by_currency: {},
  };
  const payments = data.payments ?? { success: 0, failed: 0 };
  const emptyBucket: AdminPayoutBucket = { count: 0, by_currency: {} };
  const payouts = data.payouts ?? { success: emptyBucket, pending: emptyBucket, failed: emptyBucket };

  return (
    <div className="mx-auto max-w-6xl">
      {heading}

      {/* primary KPIs */}
      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Tile icon="store" label={o.operators} value={ops.total ?? 0} />
        <Link
          href="/admin/operators"
          className="group rounded-2xl border border-outline-variant/40 bg-surface p-4 transition-colors hover:border-primary md:p-5"
        >
          <div className="flex items-center justify-between">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-secondary-fixed text-on-secondary-fixed">
              <span className="material-symbols-outlined text-[20px]">how_to_reg</span>
            </span>
            <span className="material-symbols-outlined text-[18px] text-on-surface-variant transition-colors group-hover:text-primary">
              chevron_right
            </span>
          </div>
          <p className="mt-3 font-display-xl text-[28px] leading-none text-on-surface">{ops.pending ?? 0}</p>
          <p className="mt-1 font-label-sm text-label-sm text-on-surface-variant">{o.pending}</p>
        </Link>
        <Tile icon="event" label={o.upcomingTrips} value={trips.published_upcoming ?? 0} />
        <Tile icon="confirmation_number" label={o.bookingsToday} value={bookings.today ?? 0} />
      </div>

      {/* secondary counts */}
      <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Tile icon="verified" label={o.approved} value={ops.approved ?? 0} muted />
        <Tile icon="block" label={o.suspended} value={ops.suspended ?? 0} muted />
        <Tile icon="task_alt" label={o.confirmedBookings} value={bookings.confirmed ?? 0} muted />
        <Tile
          icon="payments"
          label={`${o.paymentsSuccess} / ${o.paymentsFailed}`}
          value={`${payments.success ?? 0} / ${payments.failed ?? 0}`}
          muted
        />
      </div>

      {ops.pending > 0 && (
        <Link
          href="/admin/operators"
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-label-lg text-label-lg text-on-primary transition-colors hover:bg-primary-container"
        >
          <span className="material-symbols-outlined text-[20px]">how_to_reg</span>
          {o.reviewQueue}
        </Link>
      )}

      {/* finance */}
      <h2 className="mt-8 font-title-lg text-title-lg text-on-surface">{o.financeTitle}</h2>
      <div className="mt-3 rounded-2xl border border-outline-variant/40 bg-surface p-4 md:p-5">
        <MoneyRow label={o.grossVolume} value={fmtMoney(finance.gross_volume_by_currency, locale, o.none)} />
        <MoneyRow label={o.commission} value={fmtMoney(finance.platform_commission_by_currency, locale, o.none)} emphasis />
        <MoneyRow label={o.operatorNet} value={fmtMoney(finance.operator_net_by_currency, locale, o.none)} />
        <MoneyRow label={o.refunds} value={fmtMoney(finance.refunds_by_currency, locale, o.none)} last />
      </div>

      {/* payouts */}
      <h2 className="mt-8 font-title-lg text-title-lg text-on-surface">{o.payoutsTitle}</h2>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <PayoutCard label={o.payoutSuccess} bucket={payouts.success} locale={locale} none={o.none} countWord={o.count} tone="ok" />
        <PayoutCard label={o.payoutPending} bucket={payouts.pending} locale={locale} none={o.none} countWord={o.count} tone="wait" />
        <PayoutCard label={o.payoutFailed} bucket={payouts.failed} locale={locale} none={o.none} countWord={o.count} tone="bad" />
      </div>
    </div>
  );
}

function Tile({
  icon,
  label,
  value,
  muted,
}: {
  icon: string;
  label: string;
  value: number | string;
  muted?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-outline-variant/40 bg-surface p-4 md:p-5">
      <span
        className={`grid h-10 w-10 place-items-center rounded-xl ${
          muted ? "bg-surface-container text-on-surface-variant" : "bg-primary-fixed/60 text-on-primary-fixed-variant"
        }`}
      >
        <span className="material-symbols-outlined text-[20px]">{icon}</span>
      </span>
      <p className="mt-3 font-display-xl text-[28px] leading-none text-on-surface">{value}</p>
      <p className="mt-1 font-label-sm text-label-sm text-on-surface-variant">{label}</p>
    </div>
  );
}

function MoneyRow({
  label,
  value,
  emphasis,
  last,
}: {
  label: string;
  value: string;
  emphasis?: boolean;
  last?: boolean;
}) {
  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-2 py-2.5 ${
        last ? "" : "border-b border-outline-variant/20"
      }`}
    >
      <span className="font-body-md text-body-md text-on-surface-variant">{label}</span>
      <span className={`font-title-lg text-[15px] ${emphasis ? "text-primary" : "text-on-surface"}`}>{value}</span>
    </div>
  );
}

function PayoutCard({
  label,
  bucket,
  locale,
  none,
  countWord,
  tone,
}: {
  label: string;
  bucket: AdminPayoutBucket;
  locale: string;
  none: string;
  countWord: string;
  tone: "ok" | "wait" | "bad";
}) {
  const chip =
    tone === "ok"
      ? "bg-primary-fixed/60 text-on-primary-fixed-variant"
      : tone === "wait"
        ? "bg-secondary-fixed text-on-secondary-fixed"
        : "bg-error/10 text-error";
  return (
    <div className="rounded-2xl border border-outline-variant/40 bg-surface p-4 md:p-5">
      <div className="flex items-center justify-between">
        <span className="font-label-md text-label-md text-on-surface-variant">{label}</span>
        <span className={`rounded-full px-2.5 py-0.5 font-label-sm text-label-sm ${chip}`}>
          {bucket.count ?? 0} {countWord}
        </span>
      </div>
      <p className="mt-3 truncate font-title-lg text-[15px] text-on-surface">
        {fmtMoney(bucket.by_currency, locale, none)}
      </p>
    </div>
  );
}