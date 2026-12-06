// Trip times are stored in UTC; the API also sends them as the departure
// city's wall-clock time with its offset ("2026-11-25T07:00:00+02:00").
// Show that wall-clock time as-is (never re-interpreted in the viewer's zone),
// and convert times typed by operators from the city's zone back to UTC.

import type { Locale } from "@/i18n/dictionaries";

const tag = (locale: Locale) => (locale === "fr" ? "fr-FR" : "en-GB");
const WALL = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/;

/** The wall-clock components of an ISO string, as a Date in UTC (format with timeZone "UTC"). */
function wallDate(iso: string): Date | null {
  const m = WALL.exec(iso);
  if (!m) return null;
  const [, y, mo, d, h, mi] = m.map(Number);
  return new Date(Date.UTC(y, mo - 1, d, h, mi));
}

/** "25 Nov 2026, 07:00" in the departure city's local time. */
export function fmtLocalDateTime(
  iso: string | null | undefined,
  locale: Locale,
  opts: Intl.DateTimeFormatOptions = { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" },
): string {
  const d = iso ? wallDate(iso) : null;
  return d ? d.toLocaleString(tag(locale), { ...opts, timeZone: "UTC" }) : "—";
}

/** "UTC+2" from an offset ISO string (helps when one screen mixes cities). */
export function offsetLabel(iso: string | null | undefined): string {
  const m = iso ? /([+-])(\d{2}):(\d{2})$/.exec(iso) : null;
  if (!m) return "UTC";
  const hours = Number(m[2]);
  const mins = m[3] === "00" ? "" : `:${m[3]}`;
  return `UTC${m[1]}${hours}${mins}`;
}

/** Offset (ms) of `timeZone` from UTC at instant `utcMs`. */
function zoneOffset(utcMs: number, timeZone: string): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(new Date(utcMs));
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  return Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute"), get("second")) - utcMs;
}

/** "2026-11-25T07:00" typed for a city in `timeZone` → UTC ISO string for the API. */
export function zonedToUtcISO(wall: string, timeZone: string): string {
  const guess = wallDate(wall);
  if (!guess) throw new Error(`Invalid date-time: ${wall}`);
  let utc = guess.getTime() - zoneOffset(guess.getTime(), timeZone);
  utc = guess.getTime() - zoneOffset(utc, timeZone); // settle across offset changes
  return new Date(utc).toISOString();
}

/** Value for <input type="datetime-local"> from a local-offset ISO string. */
export function toWallInput(iso: string | null | undefined): string {
  const m = iso ? WALL.exec(iso) : null;
  return m ? `${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}` : "";
}
