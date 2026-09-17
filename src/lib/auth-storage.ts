// Token persistence. The site is a static SPA talking to a separate API, so we
// keep the JWTs in localStorage. Every access is wrapped in try/catch because
// storage can throw (private mode, disabled cookies) or be absent (SSR/build).

import type { AuthTokens } from "@/features/auth/types";

const ACCESS_KEY = "easytrip.access";
const REFRESH_KEY = "easytrip.refresh";

function read(key: string): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* ignore: storage unavailable */
  }
}

function remove(key: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    /* ignore */
  }
}

export const tokenStore = {
  get access(): string | null {
    return read(ACCESS_KEY);
  },
  get refresh(): string | null {
    return read(REFRESH_KEY);
  },
  set(tokens: AuthTokens): void {
    write(ACCESS_KEY, tokens.access);
    write(REFRESH_KEY, tokens.refresh);
  },
  setAccess(access: string): void {
    write(ACCESS_KEY, access);
  },
  clear(): void {
    remove(ACCESS_KEY);
    remove(REFRESH_KEY);
  },
};