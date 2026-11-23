"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { usePagedList } from "@/lib/usePagedList";
import { Alert, Chip, EmptyState, ErrorState, ListSkeleton, PageHeader, useErrorMessage } from "@/components/ui";
import { FilterBar, SearchFilter, SelectFilter } from "@/components/ui/filters";
import { btnSmall, card } from "@/components/ui/styles";
import LoadMoreButton from "@/components/ui/LoadMoreButton";
import {
  listAdminVehicles,
  nextPage,
  vehicleAction,
  type AdminVehicle,
  type VehicleAction,
  type VehicleStatus,
} from "@/features/admin/api/backoffice.api";

const STATUSES: VehicleStatus[] = ["ACTIVE", "INACTIVE", "MAINTENANCE", "SUSPENDED"];

export default function AdminVehiclesPage() {
  const { t } = useI18n();
  const v = t.admin.vehicles;
  const errorMessage = useErrorMessage();
  const [verified, setVerified] = useState("false"); // the verification queue first
  const [status, setStatus] = useState("");
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const vehicles = usePagedList(`vehicles:${verified}:${status}:${q}`, (signal) =>
    listAdminVehicles({ is_verified: verified, status, q }, signal),
  );

  async function act(vehicle: AdminVehicle, action: VehicleAction) {
    let note = "";
    if (action === "suspend" || action === "unverify") {
      const answer = window.prompt(v.notePrompt);
      if (answer === null) return;
      note = answer;
    }
    setBusy(vehicle.id);
    setActionError(null);
    try {
      vehicles.replace((r) => r.id === vehicle.id, await vehicleAction(vehicle.id, action, note));
    } catch (err) {
      setActionError(errorMessage(err));
    } finally {
      setBusy(null);
    }
  }

  const statusTone = (s: VehicleStatus) => (s === "ACTIVE" ? "success" : s === "SUSPENDED" ? "danger" : "neutral");

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader title={v.title} subtitle={v.subtitle} />
      <FilterBar>
        <SelectFilter
          id="f-verified"
          label={v.verification}
          value={verified}
          onChange={setVerified}
          options={[
            { value: "false", label: v.unverifiedOnly },
            { value: "true", label: v.verifiedOnly },
          ]}
        />
        <SelectFilter
          id="f-status"
          label={v.status}
          value={status}
          onChange={setStatus}
          options={STATUSES.map((s) => ({ value: s, label: v[`status${s}`] }))}
        />
        <SearchFilter id="f-q" label={t.common.search} placeholder={v.searchPlaceholder} onSearch={setQ} />
      </FilterBar>
      {actionError && (
        <div className="mt-4">
          <Alert>{actionError}</Alert>
        </div>
      )}
      {vehicles.status === "loading" ? (
        <ListSkeleton />
      ) : vehicles.status === "error" ? (
        <ErrorState error={vehicles.error} onRetry={vehicles.reload} />
      ) : vehicles.items.length === 0 ? (
        <EmptyState icon="airport_shuttle" text={v.empty} />
      ) : (
        <>
          <ul className="mt-6 space-y-3">
            {vehicles.items.map((veh) => (
              <li key={veh.id} className={card}>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface-container text-primary">
                    <span className="material-symbols-outlined text-[22px]">airport_shuttle</span>
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="truncate font-title-lg text-[16px] text-on-surface">
                        {veh.registration_number} · {veh.brand} {veh.model_name}
                      </p>
                      <Chip tone={veh.is_verified ? "success" : "warning"}>{veh.is_verified ? v.verified : v.unverified}</Chip>
                      <Chip tone={statusTone(veh.status)}>{v[`status${veh.status}`]}</Chip>
                    </div>
                    <p className="truncate font-body-sm text-body-sm text-on-surface-variant">
                      {veh.operator_name} · {veh.vehicle_type} · {veh.capacity} {v.seats}
                      {veh.amenities.length ? ` · ${veh.amenities.join(", ")}` : ""}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {veh.is_verified ? (
                      <button type="button" disabled={busy === veh.id} onClick={() => act(veh, "unverify")} className={btnSmall}>
                        {v.unverify}
                      </button>
                    ) : (
                      <button type="button" disabled={busy === veh.id} onClick={() => act(veh, "verify")} className={btnSmall}>
                        <span className="material-symbols-outlined text-[18px]">verified</span>
                        {v.verify}
                      </button>
                    )}
                    {veh.status === "SUSPENDED" ? (
                      <button type="button" disabled={busy === veh.id} onClick={() => act(veh, "reinstate")} className={btnSmall}>
                        {v.reinstate}
                      </button>
                    ) : (
                      <button type="button" disabled={busy === veh.id} onClick={() => act(veh, "suspend")} className={btnSmall}>
                        <span className="material-symbols-outlined text-[18px]">block</span>
                        {v.suspend}
                      </button>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <LoadMoreButton next={vehicles.next} fetchNext={(n) => nextPage<AdminVehicle>(n)} onLoaded={vehicles.append} />
        </>
      )}
    </div>
  );
}
