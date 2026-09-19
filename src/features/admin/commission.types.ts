export type CommissionScope = "GLOBAL" | "COUNTRY" | "VEHICLE_TYPE" | "OPERATOR" | "ROUTE";

export interface CommissionRule {
  id: string;
  scope_type: CommissionScope;
  country: string | null; // ISO code
  vehicle_type: string | null; // code
  operator: string | null; // operator id
  route: string | null; // route id
  percentage: string; // "0" .. "100"
  is_active: boolean;
  description: string;
  created_at: string;
}

export interface CommissionRuleInput {
  scope_type: CommissionScope;
  percentage: string;
  country: string | null;
  vehicle_type: string | null;
  operator: string | null;
  route: string | null;
  description: string;
  is_active: boolean;
}

/** Response of GET /admin/commission-rules/preview/?trip=<id> (services.quote_trip). */
export interface CommissionPreview {
  currency: string;
  unit_price: string;
  quantity: number;
  ticket_total: string;
  commission_percentage: string;
  commission_amount: string;
  operator_amount: string;
}