"use client";

// Small presentational building blocks shared by the operator/admin/agent portals.

import { ApiError } from "@/lib/api-client";
import { useI18n } from "@/i18n/I18nProvider";
import { btnSecondary, chipTone, labelClass, type ChipTone } from "./styles";

export function PageHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="font-headline-md text-headline-md tracking-tight text-on-surface">{title}</h1>
        {subtitle && <p className="mt-1 font-body-md text-body-md text-on-surface-variant">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function ListSkeleton({ rows = 4, height = "h-20" }: { rows?: number; height?: string }) {
  return (
    <div className="mt-6 space-y-3" aria-busy="true">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className={`${height} animate-pulse rounded-2xl border border-outline-variant/40 bg-surface-container`} />
      ))}
    </div>
  );
}

export function ErrorState({ error, onRetry }: { error?: unknown; onRetry: () => void }) {
  const { t } = useI18n();
  const message = error instanceof ApiError ? error.message : t.common.loadError;
  return (
    <div className="mt-6 flex flex-col items-center rounded-2xl border border-outline-variant/40 bg-surface p-10 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-error/10 text-error">
        <span className="material-symbols-outlined text-[28px]">error</span>
      </span>
      <p className="mt-5 font-body-md text-body-md text-on-surface-variant">{message}</p>
      <button type="button" onClick={onRetry} className={`mt-5 ${btnSecondary}`}>
        <span className="material-symbols-outlined text-[18px]">refresh</span>
        {t.common.retry}
      </button>
    </div>
  );
}

export function EmptyState({ icon, text, action }: { icon: string; text: string; action?: React.ReactNode }) {
  return (
    <div className="mt-6 rounded-3xl border border-dashed border-outline-variant/50 bg-surface px-6 py-16 text-center">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-surface-container text-primary">
        <span className="material-symbols-outlined text-[28px]">{icon}</span>
      </span>
      <p className="mt-4 font-body-md text-body-md text-on-surface-variant">{text}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function Chip({ tone = "neutral", children }: { tone?: ChipTone; children: React.ReactNode }) {
  return (
    <span className={`shrink-0 rounded-full px-2.5 py-0.5 font-label-sm text-label-sm ${chipTone[tone]}`}>
      {children}
    </span>
  );
}

export function Alert({ tone = "danger", children }: { tone?: "danger" | "success" | "info"; children: React.ReactNode }) {
  const cls =
    tone === "danger"
      ? "border-error/30 bg-error/5 text-error"
      : tone === "success"
        ? "border-primary/30 bg-primary-fixed/30 text-on-primary-fixed-variant"
        : "border-outline-variant/40 bg-surface-container-low text-on-surface-variant";
  return <div className={`rounded-xl border px-4 py-3 font-body-sm text-body-sm ${cls}`}>{children}</div>;
}

/** Label + control + hint/error. Pass the input/select as children. */
export function FormField({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      {children}
      {hint && !error && <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">{hint}</p>}
      {error && <p className="mt-1 font-body-sm text-body-sm text-error">{error}</p>}
    </div>
  );
}

export function Modal({
  title,
  onClose,
  size = "lg",
  children,
}: {
  title: string;
  onClose: () => void;
  size?: "md" | "lg" | "xl";
  children: React.ReactNode;
}) {
  const { t } = useI18n();
  const width = size === "md" ? "max-w-md" : size === "xl" ? "max-w-3xl" : "max-w-lg";
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center" role="dialog" aria-modal="true" aria-label={title}>
      <button type="button" aria-label={t.common.close} onClick={onClose} className="absolute inset-0 bg-inverse-surface/40" />
      <div className={`relative z-10 max-h-[90vh] w-full ${width} overflow-y-auto rounded-t-3xl bg-surface p-6 shadow-xl sm:rounded-3xl md:p-8`}>
        <div className="flex items-start justify-between gap-3">
          <h2 className="font-headline-md text-headline-md tracking-tight text-on-surface">{title}</h2>
          <button
            type="button"
            aria-label={t.common.close}
            onClick={onClose}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-on-surface-variant hover:bg-surface-container"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

/** Message for an action's failure: the API's message, or a generic one. */
export function useErrorMessage() {
  const { t } = useI18n();
  return (err: unknown) => (err instanceof ApiError ? err.message : t.common.genericError);
}
