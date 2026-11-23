"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { fmtDateTime } from "@/lib/format";
import { usePagedList } from "@/lib/usePagedList";
import { Chip, EmptyState, ErrorState, ListSkeleton, PageHeader } from "@/components/ui";
import { FilterBar, SearchFilter } from "@/components/ui/filters";
import { card } from "@/components/ui/styles";
import LoadMoreButton from "@/components/ui/LoadMoreButton";
import { listAudit, nextPage, type AuditEntry } from "@/features/admin/api/backoffice.api";

export default function AdminAuditPage() {
  const { t, locale } = useI18n();
  const a = t.admin.audit;
  const [action, setAction] = useState("");
  const entries = usePagedList(`audit:${action}`, (signal) => listAudit({ action }, signal));

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader title={a.title} subtitle={a.subtitle} />
      <FilterBar>
        <SearchFilter id="f-action" label={a.filter} placeholder={a.filterPlaceholder} onSearch={setAction} />
      </FilterBar>
      {entries.status === "loading" ? (
        <ListSkeleton />
      ) : entries.status === "error" ? (
        <ErrorState error={entries.error} onRetry={entries.reload} />
      ) : entries.items.length === 0 ? (
        <EmptyState icon="history" text={a.empty} />
      ) : (
        <>
          <ul className="mt-6 space-y-3">
            {entries.items.map((e) => (
              <li key={e.id} className={card}>
                <div className="flex flex-wrap items-center gap-2">
                  <Chip tone="info">{e.action}</Chip>
                  <span className="font-body-md text-body-md text-on-surface">{e.target_label || e.target_id}</span>
                </div>
                <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
                  {fmtDateTime(e.created_at, locale)} · {e.actor_name ? `${e.actor_name} (${e.actor_phone})` : a.system}
                  {e.ip_address ? ` · ${e.ip_address}` : ""}
                </p>
                {Object.keys(e.data).length > 0 && (
                  <details className="mt-2">
                    <summary className="cursor-pointer font-label-md text-label-md text-primary">{a.details}</summary>
                    <pre className="mt-2 overflow-x-auto rounded-xl bg-surface-container-low p-3 font-mono text-[12px] text-on-surface">
                      {JSON.stringify(e.data, null, 2)}
                    </pre>
                  </details>
                )}
              </li>
            ))}
          </ul>
          <LoadMoreButton next={entries.next} fetchNext={(n) => nextPage<AuditEntry>(n)} onLoaded={entries.append} />
        </>
      )}
    </div>
  );
}
