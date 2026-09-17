// Validated, typed access to public runtime config. Only NEXT_PUBLIC_* vars are
// available in the browser, so everything here is safe to ship to the client.

const DEFAULT_API_URL = "http://localhost:8000/api/v1";

function readApiUrl(): string {
  const raw = process.env.NEXT_PUBLIC_API_URL?.trim();
  const url = raw && raw.length > 0 ? raw : DEFAULT_API_URL;
  // Normalise: no trailing slash, so we can safely join with `/auth/login/`.
  return url.replace(/\/+$/, "");
}

export const env = {
  /** Base URL of the Django API, e.g. http://localhost:8000/api/v1 */
  apiUrl: readApiUrl(),
} as const;