"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/features/auth/AuthProvider";
import { ApiError } from "@/lib/api-client";
import type { PublicRole } from "@/features/auth/types";
import { inputClass } from "@/features/auth/fieldStyles";
import AuthShowcase, { type ShowcaseFeature } from "@/features/auth/AuthShowcase";
import PhoneField from "@/features/auth/PhoneField";
import PasswordField from "@/features/auth/PasswordField";
import { homePathForRole } from "@/features/auth/homePath";
import { useI18n } from "@/i18n/I18nProvider";


export default function SignupPage() {
  const { register } = useAuth();
  const { t } = useI18n();
  const a = t.auth;
  const features: ShowcaseFeature[] = [
    { icon: "qr_code_2", title: a.signupFeature1Title, desc: a.signupFeature1Desc },
    { icon: "smartphone", title: a.signupFeature2Title, desc: a.signupFeature2Desc },
    { icon: "verified_user", title: a.signupFeature3Title, desc: a.signupFeature3Desc },
  ];
  const router = useRouter();

  const [role, setRole] = useState<PublicRole>("CUSTOMER");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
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
      const user = await register({
        role,
        full_name: fullName.trim(),
        phone_number: phone,
        email: email.trim() || undefined,
        password,
      });
      router.push(homePathForRole(user.role));
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
        setFieldErrors(err.fieldErrors);
      } else {
        setError(t.common.genericError);
      }
      setSubmitting(false);
    }
  }

  return (
    <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
      <div className="mx-auto w-full max-w-md">
        <div className="rounded-3xl border border-outline-variant/40 bg-surface-container-lowest p-8 shadow-sm">
          <h1 className="font-headline-md text-headline-md tracking-tight text-on-surface">
            {a.signupTitle}
          </h1>
          <p className="mt-1 font-body-md text-body-md text-on-surface-variant">
            {a.signupSubtitle}
          </p>

          {error && (
            <div className="mt-6 rounded-xl border border-error/30 bg-error/5 px-4 py-3 font-body-sm text-body-sm text-error">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {/* role toggle */}
            <div>
              <label className="mb-2 block font-label-sm text-label-sm text-on-surface-variant">{a.iWantTo}</label>
              <div className="flex gap-2">
                {(
                  [
                    { value: "CUSTOMER", label: a.roleCustomer },
                    { value: "OPERATOR", label: a.roleOperator },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setRole(opt.value)}
                    aria-pressed={role === opt.value}
                    className={`flex-1 rounded-full px-4 py-2.5 font-label-md text-label-md transition-colors ${
                      role === opt.value
                        ? "bg-on-surface text-on-primary"
                        : "bg-surface-container-low text-on-surface-variant hover:text-on-surface"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="fullName" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
                {role === "OPERATOR" ? a.companyName : a.fullName}
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                autoComplete="name"
                value={fullName}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFullName(e.target.value)}
                placeholder={role === "OPERATOR" ? "ABC Transport Ltd" : a.yourName}
                className={inputClass}
              />
              {fieldErrors.full_name && (
                <p className="mt-1 font-body-sm text-body-sm text-error">{fieldErrors.full_name}</p>
              )}
            </div>

            <PhoneField
              id="phone"
              label={a.phone}
              error={fieldErrors.phone_number}
              onChange={setPhone}
            />

            <div>
              <label htmlFor="email" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
                {a.email} <span className="text-outline">{a.optional}</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={inputClass}
              />
              {fieldErrors.email && (
                <p className="mt-1 font-body-sm text-body-sm text-error">{fieldErrors.email}</p>
              )}
            </div>

            <PasswordField
              id="password"
              label={a.password}
              value={password}
              onChange={setPassword}
              autoComplete="new-password"
              placeholder={a.createPassword}
              error={fieldErrors.password}
              showStrength
            />

            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {a.agreePrefix}{" "}
              <Link href="/terms" className="text-primary hover:underline">
                {a.terms}
              </Link>{" "}
              {a.and}{" "}
              <Link href="/privacy" className="text-primary hover:underline">
                {a.privacy}
              </Link>
              .
            </p>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-full bg-primary py-3.5 font-title-lg text-[16px] text-on-primary shadow-md transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? a.creating : a.createAccount}
            </button>
          </form>

          <p className="mt-6 text-center font-body-md text-body-md text-on-surface-variant">
            {a.haveAccount}{" "}
            <Link href="/login" className="font-medium text-primary hover:underline">
              {a.login}
            </Link>
          </p>
        </div>
      </div>

      <AuthShowcase
        eyebrow={a.signupEyebrow}
        title={a.signupShowcaseTitle}
        subtitle={a.signupShowcaseSubtitle}
        features={features}
      />
    </div>
  );
}