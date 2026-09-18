// Operator profile + payout account + document contract (see apps/operators).

export type OperatorType = "COMPANY" | "INDIVIDUAL";
export type OperatorStatus = "DRAFT" | "PENDING" | "APPROVED" | "REJECTED";

export interface Operator {
  id: number;
  operator_type: OperatorType;
  legal_name: string;
  display_name: string;
  country: string; // ISO code
  address: string;
  contact_email: string;
  contact_phone: string;
  status: OperatorStatus;
  rejection_reason: string;
  submitted_at: string | null;
  verified_at: string | null;
  created_at: string;
}

export interface CreateOperatorInput {
  operator_type: OperatorType;
  legal_name: string;
  display_name: string;
  country: string;
  address?: string;
  contact_email?: string;
  contact_phone?: string;
}

export type UpdateOperatorInput = Partial<CreateOperatorInput>;

export type PayoutProvider = "MPESA" | "AIRTEL_MONEY" | "ORANGE_MONEY" | "MTN_MOMO";

export interface PayoutAccount {
  id: number;
  provider: PayoutProvider;
  msisdn: string;
  account_name: string;
  currency: string; // ISO code
  is_default: boolean;
  is_verified: boolean;
  created_at: string;
}

export interface PayoutAccountInput {
  provider: PayoutProvider;
  msisdn: string;
  account_name: string;
  currency: string;
  is_default: boolean;
}

export type DocumentType =
  | "NATIONAL_ID"
  | "BUSINESS_REGISTRATION"
  | "TRANSPORT_LICENSE"
  | "INSURANCE"
  | "OTHER";

export type DocumentStatus = "PENDING" | "APPROVED" | "REJECTED";

export interface OperatorDocument {
  id: number;
  document_type: DocumentType;
  status: DocumentStatus;
  note: string;
  created_at: string;
}