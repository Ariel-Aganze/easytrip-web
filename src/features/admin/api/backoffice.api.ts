// Admin back-office endpoints added in backend phase 3 (users, vehicles, trips,
// finance, audit). One module so the admin pages share the types.

import { apiFetch } from "@/lib/api-client";
import { apiFetchAll, apiFetchPage, type Page } from "@/lib/pagination";

const qs = (params: Record<string, string | undefined | null>) => {
  const q = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) if (v) q.set(k, v);
  const s = q.toString();
  return s ? `?${s}` : "";
};

/** Continue any admin list from a previous page's `next`. */
export function nextPage<T>(next: string, signal?: AbortSignal): Promise<Page<T>> {
  return apiFetchPage<T>(next, { signal });
}

// --- users ------------------------------------------------------------------
export type Role = "CUSTOMER" | "OPERATOR" | "AGENT" | "ADMIN";
export interface AdminUser {
  id: number;
  phone_number: string;
  email: string | null;
  full_name: string;
  role: Role;
  is_active: boolean;
  phone_verified: boolean;
  has_usable_password: boolean;
  date_joined: string;
  last_login: string | null;
}
export function listUsers(f: { role?: string; is_active?: string; q?: string }, signal?: AbortSignal) {
  return apiFetchPage<AdminUser>("/admin/users/" + qs(f), { signal });
}
export function createStaffUser(input: {
  phone_number: string;
  full_name: string;
  email?: string;
  role: "AGENT" | "ADMIN";
  password?: string;
}) {
  return apiFetch<AdminUser>("/admin/users/", { method: "POST", body: input });
}
export function suspendUser(id: number, reason: string) {
  return apiFetch<AdminUser>(`/admin/users/${id}/suspend/`, { method: "POST", body: { reason } });
}
export function activateUser(id: number) {
  return apiFetch<AdminUser>(`/admin/users/${id}/activate/`, { method: "POST" });
}

// --- vehicles ---------------------------------------------------------------
export type VehicleStatus = "ACTIVE" | "INACTIVE" | "MAINTENANCE" | "SUSPENDED";
export interface AdminVehicle {
  id: string;
  vehicle_type: string;
  brand: string;
  model_name: string;
  registration_number: string;
  capacity: number;
  amenities: string[];
  seat_selection_mode: "FREE" | "AUTO";
  status: VehicleStatus;
  is_verified: boolean;
  seat_count: number;
  operator: string;
  operator_name: string;
  created_at: string;
}
export function listAdminVehicles(f: { is_verified?: string; status?: string; q?: string }, signal?: AbortSignal) {
  return apiFetchPage<AdminVehicle>("/admin/vehicles/" + qs(f), { signal });
}
export type VehicleAction = "verify" | "unverify" | "suspend" | "reinstate";
// One literal path per action so the API contract check can verify each.
const VEHICLE_ACTIONS: Record<VehicleAction, (id: string, note: string) => Promise<AdminVehicle>> = {
  verify: (id, note) => apiFetch<AdminVehicle>(`/admin/vehicles/${id}/verify/`, { method: "POST", body: { note } }),
  unverify: (id, note) => apiFetch<AdminVehicle>(`/admin/vehicles/${id}/unverify/`, { method: "POST", body: { note } }),
  suspend: (id, note) => apiFetch<AdminVehicle>(`/admin/vehicles/${id}/suspend/`, { method: "POST", body: { note } }),
  reinstate: (id, note) => apiFetch<AdminVehicle>(`/admin/vehicles/${id}/reinstate/`, { method: "POST", body: { note } }),
};
export function vehicleAction(id: string, action: VehicleAction, note = "") {
  return VEHICLE_ACTIONS[action](id, note);
}

// --- trips ------------------------------------------------------------------
export type TripStatus = "DRAFT" | "PUBLISHED" | "CANCELLED" | "COMPLETED";
export interface AdminTrip {
  id: string;
  operator: string;
  operator_name: string;
  route_label: string;
  vehicle_registration: string;
  driver_name: string | null;
  departure_datetime: string;
  arrival_datetime: string | null;
  /** Wall-clock time in the departure city, with its offset. Display this. */
  departure_local: string;
  timezone: string; // IANA zone of the departure city
  price: string;
  currency: string;
  status: TripStatus;
  total_seats: number;
  seats_booked: number;
  seats_available: number;
}
export function listAdminTrips(
  f: { status?: string; date_from?: string; date_to?: string },
  signal?: AbortSignal,
) {
  return apiFetchPage<AdminTrip>("/admin/trips/" + qs(f), { signal });
}
export function cancelAdminTrip(id: string, reason: string) {
  return apiFetch<AdminTrip>(`/admin/trips/${id}/cancel/`, { method: "POST", body: { reason } });
}

// --- finance ----------------------------------------------------------------
export interface AdminPayment {
  id: string;
  reference: string;
  booking_reference: string;
  booking_status: string;
  customer_phone: string;
  provider: string;
  provider_reference: string;
  network: string;
  msisdn: string;
  amount: string;
  currency: string;
  status: "INITIATED" | "PENDING" | "SUCCESS" | "FAILED";
  failure_reason: string;
  created_at: string;
  processed_at: string | null;
}
export function listPayments(f: { status?: string; q?: string }, signal?: AbortSignal) {
  return apiFetchPage<AdminPayment>("/admin/payments/" + qs(f), { signal });
}

export type PayoutStatus = "PENDING" | "PROCESSING" | "SUCCESS" | "FAILED" | "CANCELLED";
export interface AdminPayout {
  id: string;
  reference: string;
  booking_reference: string;
  operator: string;
  operator_name: string;
  gross: string;
  commission: string;
  entitlement: string;
  deducted_amount: string;
  amount: string;
  currency: string;
  status: PayoutStatus;
  failure_reason: string;
  destination: string | null;
  release_after: string | null;
  attempts: number;
  provider_reference: string;
  created_at: string;
  paid_at: string | null;
}
export function listAdminPayouts(f: { status?: string }, signal?: AbortSignal) {
  return apiFetchPage<AdminPayout>("/admin/payouts/" + qs(f), { signal });
}
export function retryPayout(id: string) {
  return apiFetch<AdminPayout>(`/admin/payouts/${id}/retry/`, { method: "POST" });
}

export type RefundStatus = "PENDING" | "PROCESSING" | "SUCCESS" | "FAILED";
export interface AdminRefund {
  id: string;
  reference: string;
  booking: string;
  kind: "CANCELLATION" | "UNFULFILLED_PAYMENT";
  status: RefundStatus;
  refund_percentage: string;
  refund_amount: string;
  currency: string;
  reason: string;
  payment: string | null;
  operator_clawback: string;
  platform_adjustment: string;
  provider_reference: string;
  failure_reason: string;
  created_at: string;
  processed_at: string | null;
}
export function listAdminRefunds(f: { status?: string; kind?: string }, signal?: AbortSignal) {
  return apiFetchPage<AdminRefund>("/admin/refunds/" + qs(f), { signal });
}
export function retryRefund(id: string) {
  return apiFetch<AdminRefund>(`/admin/refunds/${id}/retry/`, { method: "POST" });
}

export interface ReconciliationRow {
  currency: string;
  collected: string;
  refunded: string;
  paid_out: string;
  held: string;
  refunds_owed: string;
  payouts_owed: string;
  operator_debt: string;
  revenue_by_cash_flow: string;
  revenue_by_bookings: string;
  difference: string;
  balanced: boolean;
}
export interface Reconciliation {
  generated_at: string;
  balanced: boolean;
  totals: ReconciliationRow[];
  anomalies: Record<string, string[]>;
}
export function getReconciliation(signal?: AbortSignal) {
  return apiFetch<Reconciliation>("/admin/reconciliation/", { signal });
}

// --- audit ------------------------------------------------------------------
export interface AuditEntry {
  id: string;
  created_at: string;
  action: string;
  actor: number | null;
  actor_name: string | null;
  actor_phone: string | null;
  target_type: string;
  target_id: string;
  target_label: string;
  data: Record<string, unknown>;
  ip_address: string | null;
}
export function listAudit(f: { action?: string }, signal?: AbortSignal) {
  return apiFetchPage<AuditEntry>("/admin/audit-log/" + qs(f), { signal });
}

/** For CSV export: every row matching the filters (capped). */
export function fetchAllRows<T>(path: string) {
  return apiFetchAll<T>(path, {}, 5000);
}
