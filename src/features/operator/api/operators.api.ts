// 📄 src/features/operators/api/operators.api.ts   → REPLACE THE WHOLE FILE
import { apiFetch } from "@/lib/api-client";
import type {
  CreateOperatorInput,
  DocumentType,
  Operator,
  OperatorDocument,
  PayoutAccount,
  PayoutAccountInput,
  UpdateOperatorInput,
} from "@/features/operator/types";

/** GET /operators/me/ — the signed-in user's operator profile (404 if none). */
export function getMyOperator(signal?: AbortSignal): Promise<Operator> {
  return apiFetch<Operator>("/operators/me/", { signal });
}

/** POST /operators/ — create the operator profile. */
export function createOperator(input: CreateOperatorInput): Promise<Operator> {
  return apiFetch<Operator>("/operators/", { method: "POST", body: input });
}

/** PATCH /operators/me/ — update the operator profile. */
export function updateOperator(input: UpdateOperatorInput): Promise<Operator> {
  return apiFetch<Operator>("/operators/me/", { method: "PATCH", body: input });
}

/** POST /operators/me/submit/ — submit the profile for review. */
export function submitOperator(): Promise<Operator> {
  return apiFetch<Operator>("/operators/me/submit/", { method: "POST" });
}

/** GET /operators/me/payout-accounts/ */
export function listPayoutAccounts(signal?: AbortSignal): Promise<PayoutAccount[]> {
  return apiFetch<PayoutAccount[]>("/operators/me/payout-accounts/", { signal });
}

/** POST /operators/me/payout-accounts/ */
export function addPayoutAccount(input: PayoutAccountInput): Promise<PayoutAccount> {
  return apiFetch<PayoutAccount>("/operators/me/payout-accounts/", { method: "POST", body: input });
}

/** GET /operators/me/documents/ */
export function listDocuments(signal?: AbortSignal): Promise<OperatorDocument[]> {
  return apiFetch<OperatorDocument[]>("/operators/me/documents/", { signal });
}

/** POST /operators/me/documents/ (multipart) — upload a verification document. */
export function uploadDocument(input: {
  document_type: DocumentType;
  file: File;
}): Promise<OperatorDocument> {
  const form = new FormData();
  form.append("document_type", input.document_type);
  form.append("file", input.file);
  return apiFetch<OperatorDocument>("/operators/me/documents/", { method: "POST", body: form });
}