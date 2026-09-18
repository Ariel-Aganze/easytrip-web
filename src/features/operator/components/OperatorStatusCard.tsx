"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { ApiError } from "@/lib/api-client";
import { submitOperator } from "@/features/operator/api/operators.api";
import type { Operator, OperatorStatus } from "@/features/operator/types";

const chip: Record<OperatorStatus, string> = {
  DRAFT: "bg-surface-container text-on-surface-variant",
  PENDING: "bg-secondary-fixed text-on-secondary-fixed",
  APPROVED: "bg-primary-fixed/60 text-on-primary-fixed-variant",
  REJECTED: "bg-error/10 text-error",
};

export default function OperatorStatusCard({
  operator,
  onUpdated,
}: {
  operator: Operator;
  onUpdated: (operator: Operator) => void;
}) {
  const { t } = useI18n();
  const s = t.operator.settings;
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const label: Record<OperatorStatus, string> = {
    DRAFT: s.statusDraft,
    PENDING: s.statusPending,
    APPROVED: s.statusApproved,
    REJECTED: s.statusRejected,
  };
  const hint: Record<OperatorStatus, string> = {
    DRAFT: s.statusDraftHint,
    PENDING: s.statusPendingHint,
    APPROVED: s.statusApprovedHint,
    REJECTED: s.statusDraftHint,
  };

  async function handleSubmit() {
    setError(null);
    setSubmitting(true);
    try {
      const updated = await submitOperator();
      onUpdated(updated);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : s.retry);
      setSubmitting(false);
    }
  }

  const canSubmit = operator.status === "DRAFT" || operator.status === "REJECTED";

  return (
    <div className="rounded-2xl border border-outline-variant/40 bg-surface p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-title-lg text-title-lg text-on-surface">{s.statusTitle}</h2>
          <p className="mt-1 max-w-md font-body-sm text-body-sm text-on-surface-variant">
            {hint[operator.status]}
          </p>
        </div>
        <span
          className={`rounded-full px-3 py-1 font-label-md text-label-md ${chip[operator.status]}`}
        >
          {label[operator.status]}
        </span>
      </div>

      {operator.status === "REJECTED" && operator.rejection_reason && (
        <div className="mt-4 rounded-xl border border-error/30 bg-error/5 px-4 py-3">
          <p className="font-label-sm text-label-sm text-error">{s.rejectionLabel}</p>
          <p className="mt-0.5 font-body-sm text-body-sm text-on-surface-variant">
            {operator.rejection_reason}
          </p>
        </div>
      )}

      {error && <p className="mt-4 font-body-sm text-body-sm text-error">{error}</p>}

      {canSubmit && (
        <button
          type="button"
          onClick={handleSubmit}
          disabled={submitting}
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-label-lg text-label-lg text-on-primary transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span className="material-symbols-outlined text-[18px]">send</span>
          {submitting ? s.submitting : s.submitForReview}
        </button>
      )}
    </div>
  );
}