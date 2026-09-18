"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { ApiError } from "@/lib/api-client";
import { inputClass } from "@/features/auth/fieldStyles";
import { listDocuments, uploadDocument } from "@/features/operator/api/operators.api";
import type { DocumentStatus, DocumentType, OperatorDocument } from "@/features/operator/types";

const docTypeList: DocumentType[] = [
  "NATIONAL_ID",
  "BUSINESS_REGISTRATION",
  "TRANSPORT_LICENSE",
  "INSURANCE",
  "OTHER",
];

const statusChip: Record<DocumentStatus, string> = {
  PENDING: "bg-secondary-fixed text-on-secondary-fixed",
  APPROVED: "bg-primary-fixed/60 text-on-primary-fixed-variant",
  REJECTED: "bg-error/10 text-error",
};

export default function OperatorDocuments() {
  const { t } = useI18n();
  const s = t.operator.settings;

  const [docs, setDocs] = useState<OperatorDocument[]>([]);
  const [docType, setDocType] = useState<DocumentType | "">("");
  const [file, setFile] = useState<File | null>(null);
  const [fileKey, setFileKey] = useState(0); // remounts the file input to clear it

  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  function docTypeLabel(dt: DocumentType): string {
    switch (dt) {
      case "NATIONAL_ID":
        return s.docTypeNationalId;
      case "BUSINESS_REGISTRATION":
        return s.docTypeBusinessReg;
      case "TRANSPORT_LICENSE":
        return s.docTypeTransportLicense;
      case "INSURANCE":
        return s.docTypeInsurance;
      case "OTHER":
        return s.docTypeOther;
    }
  }

  function statusLabel(st: DocumentStatus): string {
    if (st === "APPROVED") return s.docStatusApproved;
    if (st === "REJECTED") return s.docStatusRejected;
    return s.docStatusPending;
  }

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    listDocuments(controller.signal)
      .then((list) => {
        if (active) setDocs(list);
      })
      .catch(() => {
        /* parent handles hard failures */
      });
    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  async function handleUpload(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!docType || !file) return;
    setError(null);
    setFieldErrors({});
    setSubmitting(true);
    try {
      const created = await uploadDocument({ document_type: docType, file });
      setDocs((prev) => [created, ...prev]);
      setDocType("");
      setFile(null);
      setFileKey((k) => k + 1);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.fieldErrors && Object.keys(err.fieldErrors).length ? null : err.message);
        setFieldErrors(err.fieldErrors);
      } else {
        setError(s.retry);
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="rounded-2xl border border-outline-variant/40 bg-surface p-5 md:p-6">
      <h2 className="font-title-lg text-title-lg text-on-surface">{s.docsTitle}</h2>
      <p className="mt-1 font-body-md text-body-md text-on-surface-variant">{s.docsSubtitle}</p>

      {/* existing documents */}
      {docs.length === 0 ? (
        <p className="mt-5 rounded-xl border border-dashed border-outline-variant/50 px-4 py-6 text-center font-body-sm text-body-sm text-on-surface-variant">
          {s.docsEmpty}
        </p>
      ) : (
        <ul className="mt-5 space-y-3">
          {docs.map((doc) => (
            <li
              key={doc.id}
              className="flex items-center gap-3 rounded-xl border border-outline-variant/30 bg-surface-container-low px-4 py-3"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-container text-primary">
                <span className="material-symbols-outlined text-[20px]">description</span>
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-title-lg text-[15px] text-on-surface">
                  {docTypeLabel(doc.document_type)}
                </p>
                {doc.note && (
                  <p className="truncate font-body-sm text-body-sm text-on-surface-variant">{doc.note}</p>
                )}
              </div>
              <span
                className={`shrink-0 rounded-full px-2.5 py-0.5 font-label-sm text-label-sm ${statusChip[doc.status]}`}
              >
                {statusLabel(doc.status)}
              </span>
            </li>
          ))}
        </ul>
      )}

      {/* upload form */}
      {error && (
        <div className="mt-5 rounded-xl border border-error/30 bg-error/5 px-4 py-3 font-body-sm text-body-sm text-error">
          {error}
        </div>
      )}

      <form onSubmit={handleUpload} className="mt-5 space-y-4 border-t border-outline-variant/20 pt-5">
        <div>
          <label htmlFor="docType" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
            {s.docType}
          </label>
          <select
            id="docType"
            required
            value={docType}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
              setDocType(e.target.value as DocumentType)
            }
            className={inputClass}
          >
            <option value="" disabled>
              {s.selectDocType}
            </option>
            {docTypeList.map((dt) => (
              <option key={dt} value={dt}>
                {docTypeLabel(dt)}
              </option>
            ))}
          </select>
          {fieldErrors.document_type && (
            <p className="mt-1 font-body-sm text-body-sm text-error">{fieldErrors.document_type}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">{s.file}</label>
          <div className="flex items-center gap-3">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-outline-variant/60 px-4 py-2.5 font-label-md text-label-md text-on-surface transition-colors hover:border-primary hover:text-primary">
              <span className="material-symbols-outlined text-[18px]">upload_file</span>
              {s.chooseFile}
              <input
                key={fileKey}
                type="file"
                required
                accept="application/pdf,image/*"
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setFile(e.target.files && e.target.files[0] ? e.target.files[0] : null)
                }
                className="hidden"
              />
            </label>
            <span className="min-w-0 flex-1 truncate font-body-sm text-body-sm text-on-surface-variant">
              {file ? file.name : s.noFile}
            </span>
          </div>
          <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">{s.fileHint}</p>
          {fieldErrors.file && (
            <p className="mt-1 font-body-sm text-body-sm text-error">{fieldErrors.file}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting || !file || !docType}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-label-lg text-label-lg text-on-primary transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span className="material-symbols-outlined text-[18px]">cloud_upload</span>
          {submitting ? s.uploading : s.uploadDoc}
        </button>
      </form>
    </div>
  );
}