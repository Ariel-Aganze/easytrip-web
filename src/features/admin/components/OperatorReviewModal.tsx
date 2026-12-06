"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { ApiError } from "@/lib/api-client";
import {
  approveDocument,
  approveOperator,
  getAdminOperator,
  reactivateOperator,
  rejectDocument,
  rejectOperator,
  suspendOperator,
} from "@/features/admin/api/operators.api";
import type {
  AdminDocStatus,
  AdminOperator,
  AdminOperatorStatus,
} from "@/features/admin/operators.types";

const statusChip: Record<AdminOperatorStatus, string> = {
  DRAFT: "bg-surface-container text-on-surface-variant",
  PENDING: "bg-secondary-fixed text-on-secondary-fixed",
  APPROVED: "bg-primary-fixed/60 text-on-primary-fixed-variant",
  REJECTED: "bg-error/10 text-error",
  SUSPENDED: "bg-error/10 text-error",
};

const docChip: Record<AdminDocStatus, string> = {
  PENDING: "bg-secondary-fixed text-on-secondary-fixed",
  APPROVED: "bg-primary-fixed/60 text-on-primary-fixed-variant",
  REJECTED: "bg-error/10 text-error",
};

// Mobile Money brand names are the same in both languages.
const PROVIDER_LABELS: Record<string, string> = {
  MTN_MOMO: "MTN MoMo",
  ORANGE_MONEY: "Orange Money",
  AIRTEL_MONEY: "Airtel Money",
  MPESA: "M-Pesa",
  M_PESA: "M-Pesa",
};

const providerLabel = (p: string) =>
  PROVIDER_LABELS[p] ?? p.replace(/_/g, " ");

// Defined at module level: a component declared inside render is a new type on
// every render, so React would remount it (and lose state/focus) each time.
function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="font-label-sm text-label-sm text-on-surface-variant">{label}</p>
      <p className="mt-0.5 font-body-md text-body-md text-on-surface">{value || "—"}</p>
    </div>
  );
}

export default function OperatorReviewModal({
  operatorId,
  onClose,
  onUpdated,
}: {
  operatorId: string;
  onClose: () => void;
  onUpdated: (op: AdminOperator) => void;
}) {
  const { t } = useI18n();
  const a = t.admin.operators;
  const s = t.operator.settings;

  const [operator, setOperator] = useState<AdminOperator | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  const [rejecting, setRejecting] = useState(false);
  const [reason, setReason] = useState("");
  const [working, setWorking] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    getAdminOperator(operatorId, controller.signal)
      .then((op) => {
        if (!active) return;

        setOperator(op);
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;

        setLoadError(true);
        setLoading(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [operatorId]);

  const documents = operator?.documents ?? [];
  const payouts = operator?.payout_accounts ?? [];

  const statusLabel = (st: AdminOperatorStatus) =>
    st === "APPROVED"
      ? a.statusApproved
      : st === "PENDING"
        ? a.statusPending
        : st === "REJECTED"
          ? a.statusRejected
          : st === "SUSPENDED"
            ? a.statusSuspended
            : a.statusDraft;

  const docStatusLabel = (st: AdminDocStatus) =>
    st === "APPROVED"
      ? a.docStatusApproved
      : st === "REJECTED"
        ? a.docStatusRejected
        : a.docStatusPending;

  const docTypeLabel = (dt: string) =>
    dt === "NATIONAL_ID"
      ? s.docTypeNationalId
      : dt === "BUSINESS_REGISTRATION"
        ? s.docTypeBusinessReg
        : dt === "TRANSPORT_LICENSE"
          ? s.docTypeTransportLicense
          : dt === "INSURANCE"
            ? s.docTypeInsurance
            : dt === "OTHER"
              ? s.docTypeOther
              : dt.replace(/_/g, " ");

  async function reviewDocument(docId: string, approve: boolean) {
    let note = "";
    if (!approve) {
      const answer = window.prompt(a.docRejectPrompt);
      if (!answer?.trim()) return;
      note = answer.trim();
    }
    setActionError(null);
    try {
      const updated = approve
        ? await approveDocument(operatorId, docId)
        : await rejectDocument(operatorId, docId, note);
      setOperator((op) =>
        op ? { ...op, documents: (op.documents ?? []).map((d) => (d.id === docId ? { ...d, ...updated } : d)) } : op,
      );
    } catch (err) {
      setActionError(err instanceof ApiError ? err.message : t.common.genericError);
    }
  }

  async function run(action: () => Promise<AdminOperator>) {
    setWorking(true);
    setActionError(null);

    try {
      const updated = await action();

      setOperator(updated);
      onUpdated(updated);
      setRejecting(false);
      setReason("");
    } catch (err) {
      setActionError(
        err instanceof ApiError ? err.message : a.actionError,
      );
    } finally {
      setWorking(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center" role="dialog" aria-modal="true">
      <button
        type="button"
        aria-label={a.close}
        onClick={onClose}
        className="absolute inset-0 bg-inverse-surface/40"
      />

      <div className="relative z-10 max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-surface p-6 shadow-xl sm:rounded-3xl md:p-8">
        <div className="flex items-start justify-between gap-3">
          <h2 className="font-headline-md text-headline-md tracking-tight text-on-surface">
            {a.reviewTitle}
          </h2>

          <button
            type="button"
            aria-label={a.close}
            onClick={onClose}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-on-surface-variant hover:bg-surface-container"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {loading ? (
          <div className="mt-6 space-y-3">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-20 animate-pulse rounded-2xl border border-outline-variant/40 bg-surface-container"
              />
            ))}
          </div>
        ) : loadError || !operator ? (
          <p className="mt-6 rounded-xl border border-error/30 bg-error/5 px-4 py-3 font-body-sm text-body-sm text-error">
            {a.detailError}
          </p>
        ) : (
          <>
            {/* Header */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="font-title-lg text-[18px] text-on-surface">
                {operator.display_name}
              </span>

              <span
                className={`rounded-full px-2.5 py-0.5 font-label-sm text-label-sm ${
                  statusChip[operator.status]
                }`}
              >
                {statusLabel(operator.status)}
              </span>
            </div>

            {/* Profile */}
            <h3 className="mt-6 font-title-lg text-title-lg text-on-surface">
              {a.profileTitle}
            </h3>

            <div className="mt-3 grid grid-cols-1 gap-4 rounded-2xl border border-outline-variant/40 bg-surface-container-low p-4 sm:grid-cols-2">
              <Field
                label={a.legalName}
                value={operator.legal_name}
              />

              <Field
                label={a.type}
                value={
                  operator.operator_type === "COMPANY"
                    ? a.typeCompany
                    : a.typeIndividual
                }
              />

              <Field
                label={a.country}
                value={operator.country}
              />

              <Field
                label={a.email}
                value={operator.contact_email}
              />

              <Field
                label={a.phone}
                value={operator.contact_phone}
              />

              <Field
                label={a.address}
                value={operator.address ?? "—"}
              />
            </div>

            {/* Documents */}
            <h3 className="mt-6 font-title-lg text-title-lg text-on-surface">
              {a.documentsTitle}
            </h3>

            {documents.length === 0 ? (
              <p className="mt-3 rounded-2xl border border-dashed border-outline-variant/50 px-4 py-6 text-center font-body-sm text-body-sm text-on-surface-variant">
                {a.noDocuments}
              </p>
            ) : (
              <ul className="mt-3 space-y-2">
                {documents.map((doc) => (
                  <li
                    key={doc.id}
                    className="flex flex-wrap items-center gap-3 rounded-xl border border-outline-variant/40 bg-surface p-3"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-surface-container text-primary">
                      <span className="material-symbols-outlined text-[20px]">
                        description
                      </span>
                    </span>

                    <div className="min-w-0 flex-1">
                      <p className="truncate font-body-md text-body-md text-on-surface">
                        {docTypeLabel(doc.document_type)}
                      </p>

                      {doc.note && (
                        <p className="truncate font-body-sm text-body-sm text-on-surface-variant">
                          {doc.note}
                        </p>
                      )}
                    </div>

                    <span
                      className={`rounded-full px-2.5 py-0.5 font-label-sm text-label-sm ${
                        docChip[doc.status]
                      }`}
                    >
                      {docStatusLabel(doc.status)}
                    </span>

                    {doc.file && (
                      <a
                        href={doc.file}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant/60 px-3 py-1.5 font-label-sm text-label-sm text-on-surface-variant transition-colors hover:border-primary hover:text-primary"
                      >
                        <span className="material-symbols-outlined text-[18px]">
                          open_in_new
                        </span>
                        {a.viewFile}
                      </a>
                    )}

                    {doc.status !== "APPROVED" && (
                      <button
                        type="button"
                        onClick={() => reviewDocument(doc.id, true)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant/60 px-3 py-1.5 font-label-sm text-label-sm text-on-surface-variant transition-colors hover:border-primary hover:text-primary"
                      >
                        <span className="material-symbols-outlined text-[18px]">check</span>
                        {a.docApprove}
                      </button>
                    )}
                    {doc.status !== "REJECTED" && (
                      <button
                        type="button"
                        onClick={() => reviewDocument(doc.id, false)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant/60 px-3 py-1.5 font-label-sm text-label-sm text-on-surface-variant transition-colors hover:border-error hover:text-error"
                      >
                        <span className="material-symbols-outlined text-[18px]">close</span>
                        {a.docReject}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            )}

            {/* Payout accounts */}
            <h3 className="mt-6 font-title-lg text-title-lg text-on-surface">
              {a.payoutTitle}
            </h3>

            {payouts.length === 0 ? (
              <p className="mt-3 rounded-2xl border border-dashed border-outline-variant/50 px-4 py-6 text-center font-body-sm text-body-sm text-on-surface-variant">
                {a.noPayoutAccounts}
              </p>
            ) : (
              <ul className="mt-3 space-y-2">
                {payouts.map((acct) => (
                  <li
                    key={acct.id}
                    className="flex flex-wrap items-center gap-3 rounded-xl border border-outline-variant/40 bg-surface p-3"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-surface-container text-primary">
                      <span className="material-symbols-outlined text-[20px]">
                        account_balance_wallet
                      </span>
                    </span>

                    <div className="min-w-0 flex-1">
                      <p className="truncate font-body-md text-body-md text-on-surface">
                        {providerLabel(acct.provider)} · {acct.msisdn}
                      </p>

                      <p className="truncate font-body-sm text-body-sm text-on-surface-variant">
                        {acct.account_name} · {acct.currency}
                      </p>
                    </div>

                    {acct.is_default && (
                      <span className="rounded-full bg-surface-container px-2.5 py-0.5 font-label-sm text-label-sm text-on-surface-variant">
                        {a.defaultBadge}
                      </span>
                    )}

                    {acct.is_verified && (
                      <span className="inline-flex items-center gap-1 font-label-sm text-label-sm text-primary">
                        <span className="material-symbols-outlined text-[14px]">
                          verified
                        </span>
                        {a.verifiedBadge}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            )}

            {/* Rejection note already on record */}
            {operator.status === "REJECTED" &&
              operator.rejection_reason && (
                <div className="mt-6 rounded-xl border border-error/30 bg-error/5 px-4 py-3">
                  <p className="font-label-sm text-label-sm text-error">
                    {a.rejectReason}
                  </p>

                  <p className="mt-0.5 font-body-sm text-body-sm text-on-surface">
                    {operator.rejection_reason}
                  </p>
                </div>
              )}

            {actionError && (
              <p className="mt-4 rounded-xl border border-error/30 bg-error/5 px-4 py-3 font-body-sm text-body-sm text-error">
                {actionError}
              </p>
            )}

            {/* Reject reason input */}
            {rejecting && (
              <div className="mt-5">
                <label
                  htmlFor="reject-reason"
                  className="mb-1 block font-label-sm text-label-sm text-on-surface-variant"
                >
                  {a.rejectReason}
                </label>

                <textarea
                  id="reject-reason"
                  rows={3}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder={a.rejectReasonPlaceholder}
                  className="w-full rounded-xl border border-outline-variant/60 bg-surface-container-lowest px-4 py-3 font-body-md text-body-md text-on-surface outline-none focus:border-primary"
                />
              </div>
            )}

            {/* Actions */}
            {operator.status === "DRAFT" ? (
              <p className="mt-6 rounded-xl border border-outline-variant/40 bg-surface-container-low px-4 py-3 font-body-sm text-body-sm text-on-surface-variant">
                {a.draftNote}
              </p>
            ) : (
              <div className="mt-6 flex flex-wrap justify-end gap-3">
                {rejecting ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setRejecting(false);
                        setReason("");
                      }}
                      className="rounded-full border border-outline-variant/60 px-5 py-2.5 font-label-lg text-label-lg text-on-surface transition-colors hover:border-primary hover:text-primary"
                    >
                      {a.cancel}
                    </button>

                    <button
                      type="button"
                      disabled={working || reason.trim() === ""}
                      onClick={() =>
                        run(() =>
                          rejectOperator(
                            operator.id,
                            reason.trim(),
                          ),
                        )
                      }
                      className="rounded-full bg-error px-6 py-2.5 font-label-lg text-label-lg text-on-primary transition-colors disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {working ? a.working : a.confirmReject}
                    </button>
                  </>
                ) : (
                  <>
                    {operator.status === "APPROVED" && (
                      <button
                        type="button"
                        disabled={working}
                        onClick={() =>
                          run(() =>
                            suspendOperator(operator.id),
                          )
                        }
                        className="rounded-full border border-error/50 px-5 py-2.5 font-label-lg text-label-lg text-error transition-colors hover:bg-error/5 disabled:opacity-60"
                      >
                        {a.suspend}
                      </button>
                    )}

                    {operator.status === "PENDING" && (
                      <button
                        type="button"
                        disabled={working}
                        onClick={() => setRejecting(true)}
                        className="rounded-full border border-outline-variant/60 px-5 py-2.5 font-label-lg text-label-lg text-on-surface transition-colors hover:border-error hover:text-error disabled:opacity-60"
                      >
                        {a.reject}
                      </button>
                    )}

                    {operator.status === "SUSPENDED" ? (
                      <button
                        type="button"
                        disabled={working}
                        onClick={() =>
                          run(() =>
                            reactivateOperator(operator.id),
                          )
                        }
                        className="rounded-full bg-primary px-6 py-2.5 font-label-lg text-label-lg text-on-primary transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {working ? a.working : a.reactivate}
                      </button>
                    ) : (
                      operator.status !== "APPROVED" && (
                        <button
                          type="button"
                          disabled={working}
                          onClick={() =>
                            run(() =>
                              approveOperator(operator.id),
                            )
                          }
                          className="rounded-full bg-primary px-6 py-2.5 font-label-lg text-label-lg text-on-primary transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          {working ? a.working : a.approve}
                        </button>
                      )
                    )}
                  </>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}