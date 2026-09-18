"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { ApiError } from "@/lib/api-client";
import { inputClass } from "@/features/auth/fieldStyles";
import PhoneField from "@/features/auth/PhoneField";
import { addPayoutAccount, listPayoutAccounts } from "@/features/operator/api/operators.api";
import type { PayoutAccount, PayoutProvider } from "@/features/operator/types";
import type { Currency } from "@/features/geo/types";

const providers: { value: PayoutProvider; label: string }[] = [
  { value: "MPESA", label: "M-Pesa" },
  { value: "AIRTEL_MONEY", label: "Airtel Money" },
  { value: "ORANGE_MONEY", label: "Orange Money" },
  { value: "MTN_MOMO", label: "MTN MoMo" },
];

function providerLabel(value: PayoutProvider): string {
  return providers.find((p) => p.value === value)?.label ?? value;
}

export default function PayoutAccounts({ currencies }: { currencies: Currency[] }) {
  const { t } = useI18n();
  const s = t.operator.settings;

  const [accounts, setAccounts] = useState<PayoutAccount[]>([]);

  // add-form state
  const [provider, setProvider] = useState<PayoutProvider | "">("");
  const [msisdn, setMsisdn] = useState("");
  const [accountName, setAccountName] = useState("");
  const [currency, setCurrency] = useState("");
  const [isDefault, setIsDefault] = useState(false);
  const [phoneKey, setPhoneKey] = useState(0); // remounts PhoneField to clear it after add

  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    listPayoutAccounts(controller.signal)
      .then((list) => {
        if (active) setAccounts(list);
      })
      .catch(() => {
        /* the parent already handles the hard-failure case */
      });
    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  async function handleAdd(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!provider) return;
    setError(null);
    setFieldErrors({});
    setSubmitting(true);
    try {
      const created = await addPayoutAccount({
        provider,
        msisdn,
        account_name: accountName.trim(),
        currency,
        is_default: isDefault,
      });
      // A new default demotes the others; simplest is to reflect the server list.
      setAccounts((prev) =>
        isDefault ? [created, ...prev.map((a) => ({ ...a, is_default: false }))] : [created, ...prev],
      );
      setProvider("");
      setMsisdn("");
      setAccountName("");
      setCurrency("");
      setIsDefault(false);
      setPhoneKey((k) => k + 1);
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
      <h2 className="font-title-lg text-title-lg text-on-surface">{s.payoutTitle}</h2>
      <p className="mt-1 font-body-md text-body-md text-on-surface-variant">{s.payoutSubtitle}</p>

      {/* existing accounts */}
      {accounts.length === 0 ? (
        <p className="mt-5 rounded-xl border border-dashed border-outline-variant/50 px-4 py-6 text-center font-body-sm text-body-sm text-on-surface-variant">
          {s.payoutEmpty}
        </p>
      ) : (
        <ul className="mt-5 space-y-3">
          {accounts.map((a) => (
            <li
              key={a.id}
              className="flex items-center gap-3 rounded-xl border border-outline-variant/30 bg-surface-container-low px-4 py-3"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-container text-primary">
                <span className="material-symbols-outlined text-[20px]">account_balance_wallet</span>
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-title-lg text-[15px] text-on-surface">
                  {providerLabel(a.provider)} · {a.msisdn}
                </p>
                <p className="truncate font-body-sm text-body-sm text-on-surface-variant">
                  {a.account_name} · {a.currency}
                </p>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1">
                {a.is_default && (
                  <span className="rounded-full bg-primary-fixed/60 px-2 py-0.5 font-label-sm text-label-sm text-on-primary-fixed-variant">
                    {s.defaultBadge}
                  </span>
                )}
                {a.is_verified && (
                  <span className="inline-flex items-center gap-1 font-label-sm text-label-sm text-primary">
                    <span className="material-symbols-outlined text-[14px]">verified</span>
                    {s.verifiedBadge}
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* add form */}
      {error && (
        <div className="mt-5 rounded-xl border border-error/30 bg-error/5 px-4 py-3 font-body-sm text-body-sm text-error">
          {error}
        </div>
      )}

      <form onSubmit={handleAdd} className="mt-5 space-y-4 border-t border-outline-variant/20 pt-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="provider" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
              {s.provider}
            </label>
            <select
              id="provider"
              required
              value={provider}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                setProvider(e.target.value as PayoutProvider)
              }
              className={inputClass}
            >
              <option value="" disabled>
                {s.selectProvider}
              </option>
              {providers.map((p) => (
                <option key={p.value} value={p.value}>
                  {p.label}
                </option>
              ))}
            </select>
            {fieldErrors.provider && (
              <p className="mt-1 font-body-sm text-body-sm text-error">{fieldErrors.provider}</p>
            )}
          </div>

          <div>
            <label htmlFor="currency" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
              {s.currency}
            </label>
            <select
              id="currency"
              required
              value={currency}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setCurrency(e.target.value)}
              className={inputClass}
            >
              <option value="" disabled>
                {s.selectCurrency}
              </option>
              {currencies.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code} — {c.name}
                </option>
              ))}
            </select>
            {fieldErrors.currency && (
              <p className="mt-1 font-body-sm text-body-sm text-error">{fieldErrors.currency}</p>
            )}
          </div>
        </div>

        <PhoneField
          key={phoneKey}
          id="msisdn"
          label={s.mobileMoneyNumber}
          error={fieldErrors.msisdn}
          onChange={setMsisdn}
        />

        <div>
          <label htmlFor="accountName" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
            {s.accountName}
          </label>
          <input
            id="accountName"
            type="text"
            required
            value={accountName}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAccountName(e.target.value)}
            placeholder="ABC Transport Ltd"
            className={inputClass}
          />
          {fieldErrors.account_name && (
            <p className="mt-1 font-body-sm text-body-sm text-error">{fieldErrors.account_name}</p>
          )}
        </div>

        <label className="flex items-center gap-2.5">
          <input
            type="checkbox"
            checked={isDefault}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setIsDefault(e.target.checked)}
            className="h-4 w-4 rounded border-outline-variant text-primary focus:ring-primary"
          />
          <span className="font-body-md text-body-md text-on-surface">{s.makeDefault}</span>
        </label>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-label-lg text-label-lg text-on-primary transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          {submitting ? s.adding : s.addPayout}
        </button>
      </form>
    </div>
  );
}