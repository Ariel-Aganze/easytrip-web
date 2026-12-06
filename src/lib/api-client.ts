// Central API client: builds requests against the Django backend, attaches the
// JWT, transparently refreshes an expired access token once, and normalises
// every backend error into a single typed `ApiError`.

import { env } from "@/config/env";
import { tokenStore } from "@/lib/auth-storage";

/** A normalised API error. `fieldErrors` maps a form field → its first message. */
export class ApiError extends Error {
  status: number;
  fieldErrors: Record<string, string>;

  constructor(message: string, status: number, fieldErrors: Record<string, string> = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

function defaultMessage(status: number): string {
  if (status === 0) return "Can't reach the server. Check your connection and try again.";
  if (status === 401) return "Your session has expired. Please log in again.";
  if (status === 403) return "You don't have permission to do that.";
  if (status === 404) return "Not found.";
  if (status >= 500) return "Something went wrong on our side. Please try again.";
  return "Something went wrong. Please try again.";
}

// DRF returns either {detail: "..."} or {field: ["msg", ...], non_field_errors: [...]}.
function toApiError(data: unknown, status: number): ApiError {
  const fieldErrors: Record<string, string> = {};
  let message = "";

  if (data && typeof data === "object") {
    const record = data as Record<string, unknown>;
    if (typeof record.detail === "string") message = record.detail;

    for (const [key, value] of Object.entries(record)) {
      if (key === "detail" || key === "extra") continue;
      const msg = Array.isArray(value)
        ? String(value[0] ?? "")
        : typeof value === "string"
          ? value
          : "";
      if (!msg) continue;
      if (key === "non_field_errors") {
        if (!message) message = msg;
      } else {
        fieldErrors[key] = msg;
      }
    }
  }

  if (!message) message = Object.values(fieldErrors)[0] ?? defaultMessage(status);
  return new ApiError(message, status, fieldErrors);
}

// ---- transparent refresh (single-flight) ---------------------------------
let refreshInFlight: Promise<string | null> | null = null;

async function refreshAccessToken(): Promise<string | null> {
  const refresh = tokenStore.refresh;
  if (!refresh) return null;

  let res: Response;
  try {
    res = await fetch(`${env.apiUrl}/auth/token/refresh/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh }),
    });
  } catch {
    return null;
  }

  if (!res.ok) {
    tokenStore.clear(); // refresh is dead → force re-login
    return null;
  }

  const data = (await res.json()) as { access: string; refresh?: string };
  // ROTATE_REFRESH_TOKENS is on, so the backend usually returns a fresh refresh too.
  if (data.refresh) tokenStore.set({ access: data.access, refresh: data.refresh });
  else tokenStore.setAccess(data.access);
  return data.access;
}

/** The language chosen with the EN/FR toggle (same storage key as I18nProvider). */
function currentLanguage(): "en" | "fr" {
  try {
    return typeof window !== "undefined" && window.localStorage.getItem("locale") === "fr" ? "fr" : "en";
  } catch {
    return "en";
  }
}

// ---- request -------------------------------------------------------------
interface RequestOptions {
  method?: "GET" | "POST" | "PATCH" | "PUT" | "DELETE";
  body?: unknown;
  /** Attach the access token (default true). Set false for login/register. */
  auth?: boolean;
  signal?: AbortSignal;
}

export async function apiFetch<T>(path: string, opts: RequestOptions = {}): Promise<T> {
  const { method = "GET", body, auth = true, signal } = opts;
  const url = `${env.apiUrl}${path}`;

  // FormData bodies are sent as-is (multipart); the browser sets the boundary.
  const isForm = typeof FormData !== "undefined" && body instanceof FormData;

  const send = async (token: string | null): Promise<Response> => {
    // Backend messages (errors, validation) come back in the UI's language.
    const headers: Record<string, string> = { "Accept-Language": currentLanguage() };
    if (body !== undefined && !isForm) headers["Content-Type"] = "application/json";
    if (auth && token) headers["Authorization"] = `Bearer ${token}`;
    return fetch(url, {
      method,
      headers,
      body: body === undefined ? undefined : isForm ? (body as FormData) : JSON.stringify(body),
      signal,
    });
  };

  let res: Response;
  try {
    res = await send(auth ? tokenStore.access : null);
  } catch {
    throw new ApiError(defaultMessage(0), 0);
  }

  // Access token expired → refresh once (shared across concurrent calls) and retry.
  if (res.status === 401 && auth && tokenStore.refresh) {
    if (!refreshInFlight) {
      refreshInFlight = refreshAccessToken().finally(() => {
        refreshInFlight = null;
      });
    }
    const newToken = await refreshInFlight;
    if (newToken) {
      try {
        res = await send(newToken);
      } catch {
        throw new ApiError(defaultMessage(0), 0);
      }
    }
  }

  if (res.status === 204 || res.status === 205) return undefined as T;

  const text = await res.text();
  let data: unknown = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = null;
    }
  }

  if (!res.ok) throw toApiError(data, res.status);
  return data as T;
}