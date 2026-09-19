"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { getAdminDashboard } from "@/features/admin/api/admin.api";
import type { AdminDashboard } from "@/features/admin/types";

type Load = "loading" | "ready" | "error";

export default function AdminOverviewPage() {
  const { t } = useI18n();
  const o = t.admin.overview;

  const [load, setLoad] = useState<Load>("loading");
  const [data, setData] = useState<AdminDashboard | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    setLoad("loading");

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
            onClick={() => setReloadKey((k) => k + 1)}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-outline-variant/60 px-5 py-2.5 font-label-lg text-label-lg text-on-surface transition-colors hover:border-primary hover:text-primary"
          >
            <span className="material-symbols-outlined text-[18px]">refresh</span>
            {o.retry}
          </button>
        </div>
      </div>
    );
  }

  // Read every group defensively — the backend may omit fields it hasn't built.
  const ops = {
    total: data.operators?.total ?? 0,
    pending: data.operators?.pending ?? 0,
    verified: data.operators?.verified ?? 0,
    suspended: data.operators?.suspended ?? 0,
  };
  const trips = {
    published: data.trips?.published ?? 0,
    upcoming: data.trips?.upcoming ?? 0,
  };
  const bookings = {
    today: data.bookings?.today ?? 0,
    confirmed: data.bookings?.confirmed ?? 0,
  };
  const revenue = data.revenue ?? [];

  return (
    <div className="mx-auto max-w-6xl">
      {heading}

      {/* KPI tiles */}
      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Tile icon="store" label={o.operators} value={ops.total} />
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
          <p className="mt-3 font-display-xl text-[28px] leading-none text-on-surface">{ops.pending}</p>
          <p className="mt-1 font-label-sm text-label-sm text-on-surface-variant">{o.pending}</p>
        </Link>
        <Tile icon="event" label={o.upcomingTrips} value={trips.upcoming} />
        <Tile icon="confirmation_number" label={o.bookingsToday} value={bookings.today} />
      </div>

      {/* secondary counts */}
      <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Tile icon="verified" label={o.verified} value={ops.verified} muted />
        <Tile icon="block" label={o.suspended} value={ops.suspended} muted />
        <Tile icon="route" label={o.publishedTrips} value={trips.published} muted />
        <Tile icon="task_alt" label={o.confirmedBookings} value={bookings.confirmed} muted />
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

      {/* revenue */}
      <h2 className="mt-8 font-title-lg text-title-lg text-on-surface">{o.revenueTitle}</h2>
      {revenue.length === 0 ? (
        <p className="mt-3 rounded-2xl border border-dashed border-outline-variant/50 bg-surface px-5 py-8 text-center font-body-md text-body-md text-on-surface-variant">
          {o.noRevenue}
        </p>
      ) : (
        <div className="mt-3 space-y-3">
          {revenue.map((rev) => (
            <div key={rev.currency} className="rounded-2xl border border-outline-variant/40 bg-surface p-4 md:p-5">
              <p className="font-label-md text-label-md text-on-surface-variant">{rev.currency}</p>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-surface-container-low p-3">
                  <p className="font-label-sm text-label-sm text-on-surface-variant">{o.gross}</p>
                  <p className="mt-1 truncate font-title-lg text-[16px] text-on-surface">
                    {rev.gross} {rev.currency}
                  </p>
                </div>
                <div className="rounded-xl bg-surface-container-low p-3">
                  <p className="font-label-sm text-label-sm text-on-surface-variant">{o.commission}</p>
                  <p className="mt-1 truncate font-title-lg text-[16px] text-primary">
                    {rev.commission} {rev.currency}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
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
  value: number;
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