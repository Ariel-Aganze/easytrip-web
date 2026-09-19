export type AdminOperatorStatus = "DRAFT" | "PENDING" | "APPROVED" | "REJECTED" | "SUSPENDED";
export type AdminOperatorType = "COMPANY" | "INDIVIDUAL";
export type AdminDocStatus = "PENDING" | "APPROVED" | "REJECTED";

export interface AdminOperatorDocument {
  id: string;
  document_type: string; // e.g. NATIONAL_ID, BUSINESS_REGISTRATION, TRANSPORT_LICENSE, INSURANCE, OTHER
  file: string | null; // URL to the uploaded file
  status: AdminDocStatus;
  note: string;
}

export interface AdminOperatorPayoutAccount {
  id: string;
  provider: string; // enum, e.g. MTN_MOMO, ORANGE_MONEY, AIRTEL_MONEY, MPESA
  msisdn: string; // Mobile Money number
  account_name: string;
  currency: string;
  is_default: boolean;
  is_verified: boolean;
}

export interface AdminOperator {
  id: string;
  display_name: string;
  legal_name: string;
  operator_type: AdminOperatorType;
  country: string; // ISO code
  contact_email: string;
  contact_phone: string;
  address: string | null;
  status: AdminOperatorStatus;
  rejection_reason: string | null;
  submitted_at: string | null;
  created_at: string;
  // Nested in the /admin/operators/{id}/ detail response:
  documents?: AdminOperatorDocument[];
  payout_accounts?: AdminOperatorPayoutAccount[];
}