"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import LoadMoreButton from "@/components/ui/LoadMoreButton";
import { ApiError } from "@/lib/api-client";
import { inputClass } from "@/features/auth/fieldStyles";
import { getMyOperator } from "@/features/operator/api/operators.api";
import { getRatingSummary, listReviews, listReviewsNext } from "@/features/ratings/api/ratings.api";
import type { RatingSummary, Review } from "@/features/ratings/types";

type Load = "loading" | "ready" | "setup" | "error";

const STAR_VALUES = [5, 4, 3, 2, 1];

function Stars({ value, size = 18 }: { value: number; size?: number }) {
  const rounded = Math.round(value);
  return (
    <span className="inline-flex items-center" aria-label={`${value} / 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          className={`material-symbols-outlined ${n <= rounded ? "text-secondary-container" : "text-outline-variant"}`}
          style={{ fontSize: size }}
        >
          star
        </span>
      ))}
    </span>
  );
}

export default function OperatorReviewsPage() {
  const { t, locale } = useI18n();
  const r = t.operator.reviews;

  const [load, setLoad] = useState<Load>("loading");
  const [summary, setSummary] = useState<RatingSummary | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [reviewsNext, setReviewsNext] = useState<string | null>(null);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);
  const [filterRating, setFilterRating] = useState<"" | number>("");

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    getMyOperator(controller.signal)
      .then(
        // Operator exists → try the summary. A missing summary endpoint must
        // NOT be read as "not set up"; render anyway with no summary.
        () =>
          getRatingSummary(controller.signal)
            .then((s) => {
              if (!active) return;
              setSummary(s);
              setLoad("ready");
            })
            .catch(() => {
              if (!active) return;
              setSummary(null);
              setLoad("ready");
            }),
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

    listReviews({ rating: filterRating || undefined }, controller.signal)
      .then((page) => {
        if (!active) return;
        setReviews(page.items);
        setReviewsNext(page.next);
        setReviewsLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setReviews([]);
        setReviewsLoading(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [load, filterRating]);

  const fmtDate = (iso: string) =>
    new Date(iso).toLocaleDateString(locale === "fr" ? "fr-FR" : "en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const heading = (
    <div>
      <h1 className="font-headline-md text-headline-md tracking-tight text-on-surface">{r.title}</h1>
      <p className="mt-1 font-body-md text-body-md text-on-surface-variant">{r.subtitle}</p>
    </div>
  );

  if (load === "loading") {
    return (
      <div className="mx-auto max-w-5xl">
        {heading}
        <div className="mt-6 h-40 animate-pulse rounded-3xl border border-outline-variant/40 bg-surface-container" />
      </div>
    );
  }

  if (load === "setup") {
    return (
      <div className="mx-auto max-w-5xl">
        {heading}
        <div className="mt-6 flex flex-col items-center rounded-3xl border border-dashed border-outline-variant/50 bg-surface px-6 py-16 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-surface-container text-primary">
            <span className="material-symbols-outlined text-[28px]">reviews</span>
          </span>
          <h2 className="mt-5 font-title-lg text-title-lg text-on-surface">{r.setupTitle}</h2>
          <p className="mt-1 max-w-sm font-body-md text-body-md text-on-surface-variant">{r.setupText}</p>
          <Link
            href="/operator/settings"
            className="mt-6 rounded-full bg-primary px-5 py-2.5 font-label-lg text-label-lg text-on-primary transition-colors hover:bg-primary-container"
          >
            {r.goToSettings}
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
          <p className="mt-5 font-body-md text-body-md text-on-surface-variant">{r.loadError}</p>
          <button
            type="button"
            onClick={() => {
              setLoad("loading");
              setReviewsLoading(true);
              setReloadKey((k) => k + 1);
            }}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-outline-variant/60 px-5 py-2.5 font-label-lg text-label-lg text-on-surface transition-colors hover:border-primary hover:text-primary"
          >
            <span className="material-symbols-outlined text-[18px]">refresh</span>
            {r.retry}
          </button>
        </div>
      </div>
    );
  }

  const total = summary ? Object.values(summary.distribution).reduce((s, n) => s + n, 0) : 0;

  return (
    <div className="mx-auto max-w-5xl">
      {heading}

      {/* summary */}
      {summary && summary.count > 0 && (
        <div className="mt-6 grid grid-cols-1 gap-4 rounded-3xl border border-outline-variant/40 bg-surface p-5 md:grid-cols-2 md:p-6">
          <div className="flex flex-col justify-center">
            <p className="font-label-sm text-label-sm text-on-surface-variant">{r.overall}</p>
            <div className="mt-1 flex items-end gap-3">
              <span className="font-display-xl text-[44px] leading-none text-on-surface">{summary.average}</span>
              <div className="mb-1">
                <Stars value={Number(summary.average)} size={22} />
                <p className="mt-0.5 font-body-sm text-body-sm text-on-surface-variant">
                  {summary.count} {r.reviewsLabel}
                </p>
              </div>
            </div>
            {(summary.punctuality || summary.service) && (
              <div className="mt-4 space-y-1.5">
                {summary.punctuality && (
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-body-sm text-body-sm text-on-surface-variant">{r.punctuality}</span>
                    <span className="flex items-center gap-2">
                      <Stars value={Number(summary.punctuality)} size={15} />
                      <span className="font-label-sm text-label-sm text-on-surface">{summary.punctuality}</span>
                    </span>
                  </div>
                )}
                {summary.service && (
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-body-sm text-body-sm text-on-surface-variant">{r.service}</span>
                    <span className="flex items-center gap-2">
                      <Stars value={Number(summary.service)} size={15} />
                      <span className="font-label-sm text-label-sm text-on-surface">{summary.service}</span>
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* distribution */}
          <div>
            <p className="font-label-sm text-label-sm text-on-surface-variant">{r.distribution}</p>
            <div className="mt-2 space-y-1.5">
              {STAR_VALUES.map((star) => {
                const count = summary.distribution[String(star)] ?? 0;
                const pct = total > 0 ? Math.round((count / total) * 100) : 0;
                return (
                  <div key={star} className="flex items-center gap-2">
                    <span className="flex w-8 shrink-0 items-center gap-0.5 font-label-sm text-label-sm text-on-surface-variant">
                      {star}
                      <span className="material-symbols-outlined text-[13px] text-secondary-container">star</span>
                    </span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-surface-container">
                      <div className="h-full rounded-full bg-secondary-container" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="w-8 shrink-0 text-right font-label-sm text-label-sm text-on-surface-variant">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* filter */}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="font-title-lg text-title-lg text-on-surface">{r.title}</h2>
        <div className="sm:w-56">
          <label htmlFor="filter-rating" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
            {r.filterRating}
          </label>
          <select
            id="filter-rating"
            value={filterRating === "" ? "" : String(filterRating)}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
              setReviewsLoading(true);
              setFilterRating(e.target.value === "" ? "" : Number(e.target.value));
            }}
            className={inputClass}
          >
            <option value="">{r.allRatings}</option>
            {STAR_VALUES.map((star) => (
              <option key={star} value={star}>
                {star} {r.starsSuffix}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* list */}
      {reviewsLoading ? (
        <div className="mt-4 space-y-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-24 animate-pulse rounded-2xl border border-outline-variant/40 bg-surface-container" />
          ))}
        </div>
      ) : reviews.length === 0 ? (
        <div className="mt-4 rounded-3xl border border-dashed border-outline-variant/50 bg-surface px-6 py-16 text-center">
          <span className="flex mx-auto h-14 w-14 items-center justify-center rounded-2xl bg-surface-container text-primary">
            <span className="material-symbols-outlined text-[28px]">rate_review</span>
          </span>
          <p className="mt-4 font-body-md text-body-md text-on-surface-variant">
            {filterRating ? r.emptyFiltered : r.empty}
          </p>
        </div>
      ) : (
        <ul className="mt-4 space-y-3">
          {reviews.map((rev) => (
            <li key={rev.id} className="rounded-2xl border border-outline-variant/40 bg-surface p-4 md:p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate font-title-lg text-[16px] text-on-surface">{rev.passenger_name || r.anonymous}</p>
                  <p className="truncate font-body-sm text-body-sm text-on-surface-variant">
                    {rev.trip_label ? `${rev.trip_label} · ` : ""}
                    {fmtDate(rev.created_at)}
                  </p>
                </div>
                <Stars value={rev.rating} />
              </div>
              <p className="mt-2 font-body-md text-body-md text-on-surface">
                {rev.comment ? rev.comment : <span className="text-on-surface-variant">{r.noComment}</span>}
              </p>
              {(rev.punctuality || rev.service) && (
                <div className="mt-3 flex flex-wrap gap-4">
                  {rev.punctuality && (
                    <span className="inline-flex items-center gap-1.5 font-label-sm text-label-sm text-on-surface-variant">
                      {r.punctuality}
                      <Stars value={rev.punctuality} size={14} />
                    </span>
                  )}
                  {rev.service && (
                    <span className="inline-flex items-center gap-1.5 font-label-sm text-label-sm text-on-surface-variant">
                      {r.service}
                      <Stars value={rev.service} size={14} />
                    </span>
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
      {load === "ready" && !reviewsLoading && (
        <LoadMoreButton
          next={reviewsNext}
          fetchNext={listReviewsNext}
          onLoaded={(page) => {
            setReviews((prev) => [...prev, ...page.items]);
            setReviewsNext(page.next);
          }}
        />
      )}
    </div>
  );
}