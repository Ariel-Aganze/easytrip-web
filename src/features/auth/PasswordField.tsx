"use client";

import { useState } from "react";
import { inputClass } from "@/features/auth/fieldStyles";
import { useI18n } from "@/i18n/I18nProvider";

// A simple, honest strength hint: it reflects length + character variety only.
// It never blocks submission — the backend's password validators are the source
// of truth and their errors surface as the field error.
function strength(value: string, labels: readonly string[]): { score: 0 | 1 | 2 | 3; label: string } {
  let score = 0;
  if (value.length >= 8) score++;
  if (/[A-Z]/.test(value) && /[a-z]/.test(value)) score++;
  if (/\d/.test(value) || /[^A-Za-z0-9]/.test(value)) score++;
  const clamped = Math.min(score, 3) as 0 | 1 | 2 | 3;
  const label = value.length === 0 ? "" : labels[clamped];
  return { score: clamped, label };
}

const barColor = ["bg-outline-variant/40", "bg-error", "bg-secondary-container", "bg-primary"];

export default function PasswordField({
  id,
  label,
  value,
  onChange,
  autoComplete,
  placeholder,
  error,
  showStrength = false,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete: string;
  placeholder?: string;
  error?: string;
  showStrength?: boolean;
}) {
  const a = useI18n().t.auth;
  const [visible, setVisible] = useState(false);
  const s = strength(value, a.strength);

  return (
    <div>
      <label htmlFor={id} className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          name={id}
          type={visible ? "text" : "password"}
          required
          autoComplete={autoComplete}
          value={value}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`${inputClass} pr-11`}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? a.hidePassword : a.showPassword}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant transition-colors hover:text-on-surface"
        >
          <span className="material-symbols-outlined text-[20px]">
            {visible ? "visibility_off" : "visibility"}
          </span>
        </button>
      </div>

      {showStrength && value.length > 0 && (
        <div className="mt-2">
          <div className="flex gap-1">
            {[1, 2, 3].map((i) => (
              <span
                key={i}
                className={`h-1 flex-1 rounded-full ${s.score >= i ? barColor[s.score] : "bg-outline-variant/30"}`}
              />
            ))}
          </div>
          <div className="mt-1 flex justify-between">
            <span className="font-label-sm text-label-sm text-on-surface-variant">{s.label}</span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">{a.minChars}</span>
          </div>
        </div>
      )}

      {error && <p className="mt-1 font-body-sm text-body-sm text-error">{error}</p>}
    </div>
  );
}