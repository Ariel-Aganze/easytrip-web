"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { ApiError } from "@/lib/api-client";
import { useLoader } from "@/lib/useLoader";
import { Alert, Chip, EmptyState, ErrorState, ListSkeleton, PageHeader, useErrorMessage } from "@/components/ui";
import { btnPrimary, btnSmall, card } from "@/components/ui/styles";
import { deleteDriver, listDrivers, type Driver } from "@/features/fleet/drivers";
import DriverFormModal from "@/features/fleet/components/DriverFormModal";
import SetupRequired from "@/features/operator/components/SetupRequired";

export default function OperatorDriversPage() {
  const { t, locale } = useI18n();
  const d = t.operator.drivers;
  const errorMessage = useErrorMessage();
  const drivers = useLoader("drivers", (signal) => listDrivers(signal));
  const [editing, setEditing] = useState<Driver | "new" | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const fmtDate = (iso: string) =>
    new Date(`${iso}T00:00:00`).toLocaleDateString(locale === "fr" ? "fr-FR" : "en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  async function remove(driver: Driver) {
    if (!window.confirm(d.deleteConfirm)) return;
    setActionError(null);
    try {
      await deleteDriver(driver.id);
      drivers.setData((rows) => rows.filter((r) => r.id !== driver.id));
    } catch (err) {
      setActionError(err instanceof ApiError && err.status === 400 ? d.deleteBlocked : errorMessage(err));
    }
  }

  const header = (
    <PageHeader
      title={d.title}
      subtitle={d.subtitle}
      action={
        drivers.status === "ready" ? (
          <button type="button" onClick={() => setEditing("new")} className={btnPrimary}>
            <span className="material-symbols-outlined text-[18px]">person_add</span>
            {d.add}
          </button>
        ) : undefined
      }
    />
  );

  const isSetup = drivers.error instanceof ApiError && drivers.error.status === 404;

  return (
    <div className="mx-auto max-w-5xl">
      {header}
      {actionError && (
        <div className="mt-4">
          <Alert>{actionError}</Alert>
        </div>
      )}

      {drivers.status === "loading" && !drivers.data ? (
        <ListSkeleton />
      ) : isSetup ? (
        <SetupRequired title={d.setupTitle} text={d.setupText} cta={d.goToSettings} />
      ) : drivers.status === "error" ? (
        <ErrorState error={drivers.error} onRetry={drivers.reload} />
      ) : !drivers.data?.length ? (
        <EmptyState icon="id_card" text={d.empty} />
      ) : (
        <ul className="mt-6 space-y-3">
          {drivers.data.map((driver) => (
            <li key={driver.id} className={card}>
              <div className="flex flex-wrap items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface-container text-primary">
                  <span className="material-symbols-outlined text-[22px]">id_card</span>
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="truncate font-title-lg text-[16px] text-on-surface">{driver.full_name}</p>
                    <Chip tone={driver.status === "ACTIVE" ? "success" : "neutral"}>
                      {driver.status === "ACTIVE" ? d.statusActive : d.statusInactive}
                    </Chip>
                    {!driver.license_valid && <Chip tone="danger">{d.licenseExpired}</Chip>}
                  </div>
                  <p className="truncate font-body-sm text-body-sm text-on-surface-variant">
                    {d.licenseNumber}: {driver.license_number}
                    {driver.license_expiry
                      ? ` · ${driver.license_valid ? d.expires : d.expired} ${fmtDate(driver.license_expiry)}`
                      : ""}
                    {driver.phone_number ? ` · ${driver.phone_number}` : ""}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button type="button" onClick={() => setEditing(driver)} className={btnSmall}>
                    <span className="material-symbols-outlined text-[18px]">edit</span>
                    {t.common.edit}
                  </button>
                  <button type="button" onClick={() => remove(driver)} className={btnSmall} aria-label={t.common.delete}>
                    <span className="material-symbols-outlined text-[18px]">delete</span>
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      {editing && (
        <DriverFormModal
          key={editing === "new" ? "new" : editing.id}
          driver={editing === "new" ? null : editing}
          onClose={() => setEditing(null)}
          onSaved={(saved) => {
            drivers.setData((rows) =>
              rows.some((r) => r.id === saved.id) ? rows.map((r) => (r.id === saved.id ? saved : r)) : [...rows, saved],
            );
            setEditing(null);
          }}
        />
      )}
    </div>
  );
}
