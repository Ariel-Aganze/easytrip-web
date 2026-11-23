// Self-service account endpoints (backend phase 3.9).
import { apiFetch } from "@/lib/api-client";
import type { User } from "@/features/auth/types";

type Detail = { detail: string };

export function updateProfile(input: { full_name?: string; email?: string | null }): Promise<User> {
  return apiFetch<User>("/auth/me/", { method: "PATCH", body: input });
}

export function changePassword(current_password: string, new_password: string): Promise<Detail> {
  return apiFetch<Detail>("/auth/password/change/", { method: "POST", body: { current_password, new_password } });
}

export function requestPhoneCode(): Promise<Detail> {
  return apiFetch<Detail>("/auth/phone/verify/request/", { method: "POST" });
}

export function confirmPhoneCode(code: string): Promise<User> {
  return apiFetch<User>("/auth/phone/verify/confirm/", { method: "POST", body: { code } });
}

export function requestPasswordReset(phone_number: string): Promise<Detail> {
  return apiFetch<Detail>("/auth/password/reset/request/", {
    method: "POST",
    body: { phone_number },
    auth: false,
  });
}

export function confirmPasswordReset(phone_number: string, code: string, new_password: string): Promise<Detail> {
  return apiFetch<Detail>("/auth/password/reset/confirm/", {
    method: "POST",
    body: { phone_number, code, new_password },
    auth: false,
  });
}
