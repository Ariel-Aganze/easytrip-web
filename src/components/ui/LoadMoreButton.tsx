"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import type { Page } from "@/lib/pagination";

/** "Load more" for DRF-paginated lists. Renders nothing once there's no next page. */
export default function LoadMoreButton<T>({
  next,
  fetchNext,
  onLoaded,
}: {
  next: string | null;
  fetchNext: (next: string) => Promise<Page<T>>;
  onLoaded: (page: Page<T>) => void;
}) {
  const { t } = useI18n();
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  if (!next) return null;

  async function load() {
    if (!next) return;
    setLoading(true);
    setFailed(false);
    try {
      onLoaded(await fetchNext(next));
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-4 flex flex-col items-center gap-2">
      <button
        type="button"
        onClick={load}
        disabled={loading}
        className="inline-flex items-center gap-2 rounded-full border border-outline-variant/60 px-5 py-2.5 font-label-lg text-label-lg text-on-surface transition-colors hover:border-primary hover:text-primary disabled:opacity-60"
      >
        <span className={`material-symbols-outlined text-[18px] ${loading ? "animate-spin" : ""}`}>
          {loading ? "progress_activity" : "expand_more"}
        </span>
        {t.common.loadMore}
      </button>
      {failed && <p className="font-body-sm text-body-sm text-error">{t.common.loadMoreError}</p>}
    </div>
  );
}
