"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { inputClass } from "@/features/auth/fieldStyles";
import { labelClass } from "./styles";

export function FilterBar({ children }: { children: React.ReactNode }) {
  return <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">{children}</div>;
}

export function SelectFilter({
  id,
  label,
  value,
  onChange,
  options,
  allLabel,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  allLabel?: string;
}) {
  const { t } = useI18n();
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={inputClass}>
        <option value="">{allLabel ?? t.common.all}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

/** Search box that only applies on submit (Enter / button), not on every keystroke. */
export function SearchFilter({
  id,
  label,
  placeholder,
  onSearch,
}: {
  id: string;
  label: string;
  placeholder?: string;
  onSearch: (value: string) => void;
}) {
  const { t } = useI18n();
  const [draft, setDraft] = useState("");
  return (
    <form
      className="sm:col-span-2"
      onSubmit={(e) => {
        e.preventDefault();
        onSearch(draft.trim());
      }}
    >
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <div className="flex gap-2">
        <input
          id={id}
          type="search"
          value={draft}
          placeholder={placeholder}
          onChange={(e) => {
            setDraft(e.target.value);
            if (e.target.value === "") onSearch(""); // cleared with the ✕
          }}
          className={inputClass}
        />
        <button
          type="submit"
          aria-label={t.common.search}
          className="grid h-[50px] w-[50px] shrink-0 place-items-center rounded-xl border border-outline-variant/40 text-on-surface-variant hover:border-primary hover:text-primary"
        >
          <span className="material-symbols-outlined">search</span>
        </button>
      </div>
    </form>
  );
}
