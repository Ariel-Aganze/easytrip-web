// 📄 src/features/operators/components/OperatorProfileForm.tsx   → NEW FILE
"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { ApiError } from "@/lib/api-client";
import { inputClass } from "@/features/auth/fieldStyles";
import PhoneField from "@/features/auth/PhoneField";
import { createOperator, updateOperator } from "@/features/operator/api/operators.api";
import type { CreateOperatorInput, Operator, OperatorType } from "@/features/operator/types";
import type { Country } from "@/features/geo/types";

export default function OperatorProfileForm({
  operator,
  countries,
  onSaved,
}: {
  operator: Operator | null;
  countries: Country[];
  onSaved: (operator: Operator) => void;
}) {
  const { t } = useI18n();
  const s = t.operator.settings;
  const editing = operator !== null;

  const [operatorType, setOperatorType] = useState<OperatorType>(operator?.operator_type ?? "COMPANY");
  const [legalName, setLegalName] = useState(operator?.legal_name ?? "");
  const [displayName, setDisplayName] = useState(operator?.display_name ?? "");
  const [country, setCountry] = useState(operator?.country ?? "");
  const [address, setAddress] = useState(operator?.address ?? "");
  const [contactEmail, setContactEmail] = useState(operator?.contact_email ?? "");
  const [contactPhone, setContactPhone] = useState("");

  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setFieldErrors({});
    setSubmitting(true);

    const payload: CreateOperatorInput = {
      operator_type: operatorType,
      legal_name: legalName.trim(),
      display_name: displayName.trim(),
      country,
      address: address.trim() || undefined,
      contact_email: contactEmail.trim() || undefined,
      contact_phone: contactPhone || undefined, // omit when blank so we don't clear it
    };

    try {
      const saved = editing ? await updateOperator(payload) : await createOperator(payload);
      onSaved(saved);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.fieldErrors && Object.keys(err.fieldErrors).length ? null : err.message);
        setFieldErrors(err.fieldErrors);
      } else {
        setError(s.retry);
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="rounded-2xl border border-outline-variant/40 bg-surface p-5 md:p-6">
      <h2 className="font-title-lg text-title-lg text-on-surface">
        {editing ? s.profileTitle : s.createProfileTitle}
      </h2>
      {!editing && (
        <p className="mt-1 font-body-md text-body-md text-on-surface-variant">{s.createProfileSubtitle}</p>
      )}

      {error && (
        <div className="mt-5 rounded-xl border border-error/30 bg-error/5 px-4 py-3 font-body-sm text-body-sm text-error">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        {/* operator type */}
        <div>
          <label className="mb-2 block font-label-sm text-label-sm text-on-surface-variant">
            {s.operatorType}
          </label>
          <div className="flex gap-2">
            {(
              [
                { value: "COMPANY", label: s.typeCompany },
                { value: "INDIVIDUAL", label: s.typeIndividual },
              ] as const
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setOperatorType(opt.value)}
                aria-pressed={operatorType === opt.value}
                className={`flex-1 rounded-full px-4 py-2.5 font-label-md text-label-md transition-colors ${
                  operatorType === opt.value
                    ? "bg-on-surface text-on-primary"
                    : "bg-surface-container-low text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* legal name */}
        <div>
          <label htmlFor="legalName" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
            {s.legalName}
          </label>
          <input
            id="legalName"
            type="text"
            required
            value={legalName}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setLegalName(e.target.value)}
            placeholder="ABC Transport Ltd"
            className={inputClass}
          />
          <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">{s.legalNameHint}</p>
          {fieldErrors.legal_name && (
            <p className="mt-1 font-body-sm text-body-sm text-error">{fieldErrors.legal_name}</p>
          )}
        </div>

        {/* display name */}
        <div>
          <label htmlFor="displayName" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
            {s.displayName}
          </label>
          <input
            id="displayName"
            type="text"
            required
            value={displayName}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDisplayName(e.target.value)}
            placeholder="ABC Transport"
            className={inputClass}
          />
          <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">{s.displayNameHint}</p>
          {fieldErrors.display_name && (
            <p className="mt-1 font-body-sm text-body-sm text-error">{fieldErrors.display_name}</p>
          )}
        </div>

        {/* country */}
        <div>
          <label htmlFor="country" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
            {s.country}
          </label>
          <select
            id="country"
            required
            value={country}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setCountry(e.target.value)}
            className={inputClass}
          >
            <option value="" disabled>
              {s.selectCountry}
            </option>
            {countries.map((c) => (
              <option key={c.code} value={c.code}>
                {c.name}
              </option>
            ))}
          </select>
          {fieldErrors.country && (
            <p className="mt-1 font-body-sm text-body-sm text-error">{fieldErrors.country}</p>
          )}
        </div>

        {/* address */}
        <div>
          <label htmlFor="address" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
            {s.address} <span className="text-outline">{s.optional}</span>
          </label>
          <input
            id="address"
            type="text"
            value={address}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAddress(e.target.value)}
            className={inputClass}
          />
          {fieldErrors.address && (
            <p className="mt-1 font-body-sm text-body-sm text-error">{fieldErrors.address}</p>
          )}
        </div>

        {/* contact email */}
        <div>
          <label htmlFor="contactEmail" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
            {s.contactEmail} <span className="text-outline">{s.optional}</span>
          </label>
          <input
            id="contactEmail"
            type="email"
            value={contactEmail}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setContactEmail(e.target.value)}
            placeholder="ops@example.com"
            className={inputClass}
          />
          {fieldErrors.contact_email && (
            <p className="mt-1 font-body-sm text-body-sm text-error">{fieldErrors.contact_email}</p>
          )}
        </div>

        {/* contact phone (optional) */}
        <div>
          <PhoneField
            id="contactPhone"
            label={`${s.contactPhone} ${s.optional}`}
            required={false}
            error={fieldErrors.contact_phone}
            onChange={setContactPhone}
          />
          {editing && (
            <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">{s.keepPhoneHint}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="rounded-full bg-primary px-6 py-3 font-label-lg text-label-lg text-on-primary shadow-sm transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? s.saving : editing ? s.saveProfile : s.createProfile}
        </button>
      </form>
    </div>
  );
}