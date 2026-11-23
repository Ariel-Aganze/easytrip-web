"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { inputClass } from "@/features/auth/fieldStyles";
import { Alert, FormField, Modal, useErrorMessage } from "@/components/ui";
import { btnPrimary, btnSecondary } from "@/components/ui/styles";
import { assignDriver } from "@/features/trips/api/trips.api";
import type { Trip } from "@/features/trips/types";
import type { Driver } from "@/features/fleet/drivers";

export default function AssignDriverModal({
  trip,
  drivers,
  onClose,
  onSaved,
}: {
  trip: Trip;
  drivers: Driver[];
  onClose: () => void;
  onSaved: (trip: Trip) => void;
}) {
  const { t } = useI18n();
  const tr = t.operator.trips;
  const errorMessage = useErrorMessage();
  const [driverId, setDriverId] = useState(trip.driver ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const options = drivers.filter((d) => d.status === "ACTIVE" || d.id === trip.driver);

  async function save() {
    setSaving(true);
    setError(null);
    try {
      onSaved(await assignDriver(trip.id, driverId || null));
    } catch (err) {
      setError(errorMessage(err));
      setSaving(false);
    }
  }

  return (
    <Modal title={tr.assignDriverTitle} onClose={onClose} size="md">
      <div className="mt-5 space-y-4">
        {error && <Alert>{error}</Alert>}
        <FormField id="assign-driver" label={tr.driver} hint={tr.assignDriverHint}>
          <select id="assign-driver" value={driverId} onChange={(e) => setDriverId(e.target.value)} className={inputClass}>
            <option value="">{tr.noDriver}</option>
            {options.map((d) => (
              <option key={d.id} value={d.id}>
                {d.full_name}
                {d.license_valid ? "" : ` (${tr.licenseExpired})`}
              </option>
            ))}
          </select>
        </FormField>
        <div className="flex justify-end gap-3 pt-2">
          <button type="button" onClick={onClose} className={btnSecondary}>
            {t.common.cancel}
          </button>
          <button type="button" onClick={save} disabled={saving} className={btnPrimary}>
            {saving ? t.common.saving : t.common.save}
          </button>
        </div>
      </div>
    </Modal>
  );
}
