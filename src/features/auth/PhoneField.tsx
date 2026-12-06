// 📄 src/features/auth/PhoneField.tsx   → REPLACE THE WHOLE FILE
"use client";

import { useI18n } from "@/i18n/I18nProvider";
import { useState } from "react";

const countries = [
  { code: "CD", dial: "+243", label: "DR Congo" },
  { code: "RW", dial: "+250", label: "Rwanda" },
  { code: "UG", dial: "+256", label: "Uganda" },
  { code: "KE", dial: "+254", label: "Kenya" },
] as const;

/** Compose an E.164 number from a dial code and a locally typed number. */
export function toE164(dial: string, local: string): string {
  const digits = local.replace(/\D/g, "").replace(/^0+/, "");
  return digits ? `${dial}${digits}` : "";
}

export default function PhoneField({
  id,
  label,
  error,
  required = true,
  onChange,
}: {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  /** Called with the composed E.164 value, e.g. "+243991234567". */
  onChange: (value: string) => void;
}) {
  const countryCodeLabel = useI18n().t.auth.countryCode;
  const [dial, setDial] = useState<string>("+243");
  const [local, setLocal] = useState("");

  function update(nextDial: string, nextLocal: string) {
    setDial(nextDial);
    setLocal(nextLocal);
    onChange(toE164(nextDial, nextLocal));
  }

  return (
    <div>
      <label htmlFor={id} className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
        {label}
      </label>
      <div className="flex items-stretch overflow-hidden rounded-xl border border-outline-variant/40 bg-surface focus-within:border-primary focus-within:ring-1 focus-within:ring-primary">
        <select
          aria-label={countryCodeLabel}
          value={dial}
          onChange={(e: React.ChangeEvent<HTMLSelectElement>) => update(e.target.value, local)}
          className="border-0 border-r border-outline-variant/40 bg-surface-container-low px-3 text-[14px] text-on-surface focus:ring-0"
        >
          {countries.map((c) => (
            <option key={c.code} value={c.dial}>
              {c.code} {c.dial}
            </option>
          ))}
        </select>
        <input
          id={id}
          name={id}
          type="tel"
          inputMode="tel"
          required={required}
          autoComplete="tel-national"
          value={local}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => update(dial, e.target.value)}
          placeholder="991 234 567"
          className="w-full border-0 bg-transparent px-4 py-3 text-[15px] text-on-surface placeholder:text-outline focus:ring-0"
        />
      </div>
      {error && <p className="mt-1 font-body-sm text-body-sm text-error">{error}</p>}
    </div>
  );
}