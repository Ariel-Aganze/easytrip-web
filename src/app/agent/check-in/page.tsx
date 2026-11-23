"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { ApiError } from "@/lib/api-client";
import { validateTicket } from "@/features/agent/api/agent.api";
import type { CheckInResult } from "@/features/agent/types";
import QrScanner from "@/features/agent/components/QrScanner";

export default function AgentCheckInPage() {
  const { t, locale } = useI18n();
  const c = t.agent.checkIn;

  const [token, setToken] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<CheckInResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);

  const fmtDateTime = (iso: string) =>
    new Date(iso).toLocaleString(locale === "fr" ? "fr-FR" : "en-GB", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });

  async function check(value: string) {
    setSubmitting(true);
    setError(null);
    setResult(null);
    try {
      const res = await validateTicket(value);
      setResult(res);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : c.error);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (token.trim() === "") {
      setError(c.emptyToken);
      setResult(null);
      return;
    }
    await check(token.trim());
  }

  function handleScan(value: string) {
    setScanning(false); // stop the camera while we check
    setToken(value);
    check(value);
  }

  function reset() {
    setToken("");
    setResult(null);
    setError(null);
  }

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="font-headline-md text-headline-md tracking-tight text-on-surface">{c.title}</h1>
      <p className="mt-1 font-body-md text-body-md text-on-surface-variant">{c.subtitle}</p>

      {/* result */}
      {result && (
        <div className="mt-6 rounded-3xl border border-primary/30 bg-primary-fixed/20 p-5 md:p-6">
          <div className="flex items-center gap-2 text-primary">
            <span className="material-symbols-outlined text-[26px]">task_alt</span>
            <span className="font-title-lg text-title-lg">{c.checkedIn}</span>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field label={c.passenger} value={result.ticket.passenger_name} />
            <Field label={c.seat} value={result.ticket.seat_number} />
            <Field label={c.route} value={`${result.ticket.origin} → ${result.ticket.destination}`} />
            <Field label={c.departure} value={fmtDateTime(result.ticket.departure_datetime)} />
            <Field label={c.ticket} value={result.ticket.ticket_number} />
            <Field label={c.operator} value={result.ticket.operator_name} />
          </div>
          <button
            type="button"
            onClick={() => {
              reset();
              setScanning(true); // straight back to scanning the next passenger
            }}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-label-lg text-label-lg text-on-primary transition-colors hover:bg-primary-container"
          >
            <span className="material-symbols-outlined text-[20px]">qr_code_scanner</span>
            {c.clear}
          </button>
        </div>
      )}

      {/* camera scanner */}
      {!result && (
        <div className="mt-6 space-y-3">
          {scanning ? (
            <>
              <QrScanner onScan={handleScan} />
              <button
                type="button"
                onClick={() => setScanning(false)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-outline-variant/60 px-6 py-3 font-label-lg text-label-lg text-on-surface hover:border-primary hover:text-primary"
              >
                {c.stopCamera}
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => {
                setError(null);
                setScanning(true);
              }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-title-lg text-[16px] text-on-primary shadow-sm transition-colors hover:bg-primary-container"
            >
              <span className="material-symbols-outlined text-[22px]">qr_code_scanner</span>
              {c.scanWithCamera}
            </button>
          )}
          {submitting && scanning === false && !error && (
            <p className="text-center font-body-sm text-body-sm text-on-surface-variant">{c.validating}</p>
          )}
        </div>
      )}

      {/* manual entry (hidden once a result is shown) */}
      {!result && (
        <form onSubmit={handleSubmit} className="mt-6 rounded-3xl border border-outline-variant/40 bg-surface p-5 md:p-6">
          <p className="flex items-start gap-2 font-body-sm text-body-sm text-on-surface-variant">
            <span className="material-symbols-outlined text-[18px]">info</span>
            {c.hint}
          </p>

          {error && (
            <div className="mt-4 flex items-start gap-2 rounded-xl border border-error/30 bg-error/5 px-4 py-3 font-body-sm text-body-sm text-error">
              <span className="material-symbols-outlined text-[18px]">error</span>
              {error}
            </div>
          )}

          <label htmlFor="qr-token" className="mb-1 mt-4 block font-label-sm text-label-sm text-on-surface-variant">
            {c.tokenLabel}
          </label>
          <textarea
            id="qr-token"
            rows={3}
            value={token}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setToken(e.target.value)}
            placeholder={c.tokenPlaceholder}
            className="w-full rounded-xl border border-outline-variant/60 bg-surface-container-lowest px-4 py-3 font-body-md text-body-md text-on-surface outline-none focus:border-primary"
          />

          <button
            type="submit"
            disabled={submitting}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-title-lg text-[16px] text-on-primary shadow-sm transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span className="material-symbols-outlined text-[20px]">how_to_reg</span>
            {submitting ? c.validating : c.validate}
          </button>
        </form>
      )}
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="font-label-sm text-label-sm text-on-surface-variant">{label}</p>
      <p className="mt-0.5 font-title-lg text-[15px] text-on-surface">{value || "—"}</p>
    </div>
  );
}