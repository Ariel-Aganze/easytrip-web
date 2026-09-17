// Typed calls for the auth endpoints on the Django backend.

import { apiFetch } from "@/lib/api-client";
import type { LoginInput, LoginResponse, RegisterInput, User } from "@/features/auth/types";

/** POST /auth/login/ — exchange phone + password for tokens and the user. */
export function login(input: LoginInput): Promise<LoginResponse> {
  return apiFetch<LoginResponse>("/auth/login/", { method: "POST", body: input, auth: false });
}

/** POST /auth/register/ — create an account. Returns the user (no tokens). */
export function register(input: RegisterInput): Promise<User> {
  return apiFetch<User>("/auth/register/", { method: "POST", body: input, auth: false });
}

/** GET /auth/me/ — the currently authenticated user. */
export function fetchMe(): Promise<User> {
  return apiFetch<User>("/auth/me/", { method: "GET" });
}

/** POST /auth/logout/ — blacklist the refresh token server-side. */
export function logout(refresh: string): Promise<void> {
  return apiFetch<void>("/auth/logout/", { method: "POST", body: { refresh }, auth: true });
}