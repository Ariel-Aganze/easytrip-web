"use client";

import { useEffect } from "react";
import { env } from "@/config/env";

/**
 * Sends uncaught browser errors to Sentry when NEXT_PUBLIC_SENTRY_DSN is set.
 * Loaded lazily so the SDK costs nothing when reporting is off (e.g. local dev).
 */
export default function ErrorReporting() {
  useEffect(() => {
    if (!env.sentryDsn) return;
    import("@sentry/browser").then((Sentry) => {
      Sentry.init({
        dsn: env.sentryDsn,
        environment: env.environment,
        tracesSampleRate: 0, // errors only; no performance tracing
        sendDefaultPii: false, // never send IPs/cookies by default
      });
    });
  }, []);
  return null;
}
