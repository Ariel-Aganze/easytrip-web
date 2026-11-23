import type { Locale } from "@/i18n/dictionaries";

const tag = (locale: Locale) => (locale === "fr" ? "fr-FR" : "en-GB");

export function fmtDate(iso: string | null | undefined, locale: Locale): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString(tag(locale), { day: "2-digit", month: "short", year: "numeric" });
}

export function fmtDateTime(iso: string | null | undefined, locale: Locale): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleString(tag(locale), {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function fmtMoney(amount: string | number | null | undefined, currency: string, locale: Locale): string {
  if (amount === null || amount === undefined || amount === "") return "—";
  const n = Number(amount);
  const zeroDecimals = currency === "RWF" || currency === "UGX";
  return `${n.toLocaleString(tag(locale), {
    minimumFractionDigits: zeroDecimals ? 0 : 2,
    maximumFractionDigits: zeroDecimals ? 0 : 2,
  })} ${currency}`;
}
