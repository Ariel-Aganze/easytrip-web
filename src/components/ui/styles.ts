// Shared class strings for the portal UIs (same tokens as the existing pages).
export const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 font-label-lg text-label-lg text-on-primary transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-60";
export const btnSecondary =
  "inline-flex items-center justify-center gap-2 rounded-full border border-outline-variant/60 px-5 py-2.5 font-label-lg text-label-lg text-on-surface transition-colors hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-60";
export const btnSmall =
  "inline-flex shrink-0 items-center gap-1.5 rounded-full border border-outline-variant/60 px-4 py-2 font-label-md text-label-md text-on-surface-variant transition-colors hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-60";
export const btnDanger =
  "inline-flex items-center justify-center gap-2 rounded-full bg-error px-5 py-2.5 font-label-lg text-label-lg text-on-error transition-colors hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60";
export const card = "rounded-2xl border border-outline-variant/40 bg-surface p-4 md:p-5";
export const labelClass = "mb-1 block font-label-sm text-label-sm text-on-surface-variant";

export type ChipTone = "neutral" | "info" | "success" | "warning" | "danger";
export const chipTone: Record<ChipTone, string> = {
  neutral: "bg-surface-container text-on-surface-variant",
  info: "bg-primary-fixed/40 text-on-primary-fixed-variant",
  success: "bg-primary-fixed/60 text-on-primary-fixed-variant",
  warning: "bg-secondary-fixed text-on-secondary-fixed",
  danger: "bg-error/10 text-error",
};
