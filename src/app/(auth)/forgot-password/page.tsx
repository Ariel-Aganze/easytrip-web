"use client";

import Link from "next/link";
import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { ApiError } from "@/lib/api-client";
import { inputClass } from "@/features/auth/fieldStyles";
import PhoneField from "@/features/auth/PhoneField";
import PasswordField from "@/features/auth/PasswordField";
import { confirmPasswordReset, requestPasswordReset } from "@/features/auth/api/account.api";
import { Alert, FormField } from "@/components/ui";
import { btnPrimary } from "@/components/ui/styles";

type Step = "phone" | "code" | "done";

export default function ForgotPasswordPage() {
  const { t } = useI18n();
  const a = t.account;
  const [step, setStep] = useState<Step>("phone");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  async function run(action: () => Promise<void>) {
    setBusy(true);
    setError(null);
    setFieldErrors({});
    try {
      await action();
    } catch (err) {
      if (err instanceof ApiError) {
        setFieldErrors(err.fieldErrors);
        setError(err.fieldErrors.new_password ? null : err.message);
      } else setError(t.common.genericError);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="rounded-3xl border border-outline-variant/40 bg-surface-container-lowest p-8 shadow-sm">
        <h1 className="font-headline-md text-headline-md tracking-tight text-on-surface">{a.forgotTitle}</h1>

        {step === "phone" && (
          <form
            className="mt-6 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              run(async () => {
                await requestPasswordReset(phone);
                setStep("code");
              });
            }}
          >
            <p className="font-body-md text-body-md text-on-surface-variant">{a.forgotIntro}</p>
            {error && <Alert>{error}</Alert>}
            <PhoneField id="phone" label={t.admin.users.phone} onChange={setPhone} error={fieldErrors.phone_number} />
            <button type="submit" disabled={busy || !phone} className={`w-full ${btnPrimary}`}>
              {a.sendResetCode}
            </button>
          </form>
        )}

        {step === "code" && (
          <form
            className="mt-6 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              run(async () => {
                await confirmPasswordReset(phone, code.trim(), password);
                setStep("done");
              });
            }}
          >
            <Alert tone="info">{a.resetSent}</Alert>
            {error && <Alert>{error}</Alert>}
            <FormField id="code" label={a.code} error={fieldErrors.code}>
              <input
                id="code"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                required
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                className={`${inputClass} tracking-[0.4em]`}
              />
            </FormField>
            <PasswordField
              id="new-password"
              label={a.newPassword}
              value={password}
              onChange={setPassword}
              autoComplete="new-password"
              error={fieldErrors.new_password}
            />
            <button type="submit" disabled={busy || code.length !== 6 || !password} className={`w-full ${btnPrimary}`}>
              {a.setPassword}
            </button>
            <button
              type="button"
              onClick={() => setStep("phone")}
              className="w-full font-label-lg text-label-lg text-primary hover:underline"
            >
              {a.useAnotherNumber}
            </button>
          </form>
        )}

        {step === "done" && (
          <div className="mt-6 space-y-4">
            <Alert tone="success">{a.resetDone}</Alert>
            <Link href="/login" className={`w-full ${btnPrimary}`}>
              {a.goToLogin}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
