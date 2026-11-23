"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/features/auth/AuthProvider";
import { ApiError } from "@/lib/api-client";
import AuthShowcase, { type ShowcaseFeature } from "@/features/auth/AuthShowcase";
import PhoneField from "@/features/auth/PhoneField";
import PasswordField from "@/features/auth/PasswordField";
import { homePathForRole } from "@/features/auth/homePath";
import { useI18n } from "@/i18n/I18nProvider";

const features: ShowcaseFeature[] = [
  {
    icon: "wifi_off",
    title: "Works offline",
    desc: "Show your QR ticket at the boarding gate even without a signal.",
  },
  {
    icon: "smartphone",
    title: "Mobile Money",
    desc: "Pay and get refunded with MTN, Airtel, M-Pesa or Orange Money.",
  },
];

export default function LoginPage() {
  const { login } = useAuth();
  const { t } = useI18n();
  const router = useRouter();

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setFieldErrors({});
    setSubmitting(true);
    try {
      const user = await login({ phone_number: phone, password });
      router.push(homePathForRole(user.role));
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
        setFieldErrors(err.fieldErrors);
      } else {
        setError("Something went wrong. Please try again.");
      }
      setSubmitting(false);
    }
  }

  return (
    <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
      <div className="mx-auto w-full max-w-md">
        <div className="rounded-3xl border border-outline-variant/40 bg-surface-container-lowest p-8 shadow-sm">
          <h1 className="font-headline-md text-headline-md tracking-tight text-on-surface">
            Log in to EASYTRIP
          </h1>
          <p className="mt-1 font-body-md text-body-md text-on-surface-variant">
            Access your tickets and bookings across DRC, Rwanda, Uganda &amp; Kenya.
          </p>

          {error && (
            <div className="mt-6 rounded-xl border border-error/30 bg-error/5 px-4 py-3 font-body-sm text-body-sm text-error">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <PhoneField
              id="phone"
              label="Phone number"
              error={fieldErrors.phone_number}
              onChange={setPhone}
            />
            <PasswordField
              id="password"
              label="Password"
              value={password}
              onChange={setPassword}
              autoComplete="current-password"
              placeholder="••••••••"
              error={fieldErrors.password}
            />
            <div className="-mt-1 text-right">
              <Link href="/forgot-password" className="font-label-lg text-label-lg text-primary hover:underline">
                {t.account.forgotLink}
              </Link>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-full bg-primary py-3.5 font-title-lg text-[16px] text-on-primary shadow-md transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "Logging in…" : "Log in"}
            </button>
          </form>

          <p className="mt-6 text-center font-body-md text-body-md text-on-surface-variant">
            New to EASYTRIP?{" "}
            <Link href="/signup" className="font-medium text-primary hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>

      <AuthShowcase
        eyebrow="Welcome back"
        title="Your trips, across the Great Lakes region"
        subtitle="Log in to see your tickets, saved details and bookings across DRC, Rwanda, Uganda and Kenya."
        features={features}
      />
    </div>
  );
}