"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { ApiError } from "@/lib/api-client";
import { inputClass } from "@/features/auth/fieldStyles";
import { Alert, FormField, Modal } from "@/components/ui";
import { btnPrimary, btnSecondary } from "@/components/ui/styles";
import { createDriver, updateDriver, type Driver, type DriverStatus } from "@/features/fleet/drivers";

export default function DriverFormModal({
  driver,
  onClose,
  onSaved,
}: {
  driver?: Driver | null;
  onClose: () => void;
  onSaved: (driver: Driver) => void;
}) {
  const { t } = useI18n();
  const d = t.operator.drivers;
  const editing = Boolean(driver);

  const [fullName, setFullName] = useState(driver?.full_name ?? "");
  const [phone, setPhone] = useState(driver?.phone_number ?? "");
  const [license, setLicense] = useState(driver?.license_number ?? "");
  const [expiry, setExpiry] = useState(driver?.license_expiry ?? "");
  const [status, setStatus] = useState<DriverStatus>(driver?.status ?? "ACTIVE");
  const [notes, setNotes] = useState(driver?.notes ?? "");
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    setFieldErrors({});
    const payload = {
      full_name: fullName.trim(),
      phone_number: phone.trim(),
      license_number: license.trim(),
      license_expiry: expiry || null,
      status,
      notes: notes.trim(),
    };
    try {
      onSaved(driver ? await updateDriver(driver.id, payload) : await createDriver(payload));
    } catch (err) {
      if (err instanceof ApiError) {
        setFieldErrors(err.fieldErrors);
        setError(Object.keys(err.fieldErrors).length ? null : err.message);
      } else {
        setError(t.common.genericError);
      }
      setSubmitting(false);
    }
  }

  return (
    <Modal title={editing ? d.editTitle : d.addTitle} onClose={onClose}>
      {error && (
        <div className="mt-5">
          <Alert>{error}</Alert>
        </div>
      )}
      <form onSubmit={submit} className="mt-5 space-y-4">
        <FormField id="driver-name" label={d.fullName} error={fieldErrors.full_name}>
          <input id="driver-name" required value={fullName} onChange={(e) => setFullName(e.target.value)} className={inputClass} />
        </FormField>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField id="driver-phone" label={d.phone} error={fieldErrors.phone_number}>
            <input
              id="driver-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+243…"
              className={inputClass}
            />
          </FormField>
          <FormField id="driver-license" label={d.licenseNumber} error={fieldErrors.license_number}>
            <input id="driver-license" required value={license} onChange={(e) => setLicense(e.target.value)} className={inputClass} />
          </FormField>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField id="driver-expiry" label={d.licenseExpiry} hint={d.licenseExpiryHint} error={fieldErrors.license_expiry}>
            <input id="driver-expiry" type="date" value={expiry} onChange={(e) => setExpiry(e.target.value)} className={inputClass} />
          </FormField>
          <FormField id="driver-status" label={d.status} error={fieldErrors.status}>
            <select
              id="driver-status"
              value={status}
              onChange={(e) => setStatus(e.target.value as DriverStatus)}
              className={inputClass}
            >
              <option value="ACTIVE">{d.statusActive}</option>
              <option value="INACTIVE">{d.statusInactive}</option>
            </select>
          </FormField>
        </div>
        <FormField id="driver-notes" label={d.notes} error={fieldErrors.notes}>
          <input id="driver-notes" value={notes} maxLength={255} onChange={(e) => setNotes(e.target.value)} className={inputClass} />
        </FormField>
        <div className="flex justify-end gap-3 pt-2">
          <button type="button" onClick={onClose} className={btnSecondary}>
            {t.common.cancel}
          </button>
          <button type="submit" disabled={submitting} className={btnPrimary}>
            {submitting ? t.common.saving : t.common.save}
          </button>
        </div>
      </form>
    </Modal>
  );
}
