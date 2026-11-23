"use client";

import Link from "next/link";
import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { ApiError } from "@/lib/api-client";
import { useAuth } from "@/features/auth/AuthProvider";
import RequireAuth from "@/features/auth/RequireAuth";
import { homePathForRole } from "@/features/auth/homePath";
import { inputClass } from "@/features/auth/fieldStyles";
import PasswordField from "@/features/auth/PasswordField";
import {
  changePassword,
  confirmPhoneCode,
  requestPhoneCode,
  updateProfile,
} from "@/features/auth/api/account.api";
import { Alert, Chip, FormField } from "@/components/ui";
import { btnPrimary, btnSecondary } from "@/components/ui/styles";
import type { User } from "@/features/auth/types";

const section = "rounded-3xl border border-outline-variant/40 bg-surface-container-lowest p-6 shadow-sm md:p-8";

function useAction() {
  const { t } = useI18n();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState<string | null>(null);
  async function run(action: () => Promise<string>) {
    setBusy(true);
    setError(null);
    setMessage(null);
    setFieldErrors({});
    try {
      setMessage(await action());
    } catch (err) {
      if (err instanceof ApiError) {
        setFieldErrors(err.fieldErrors);
        setError(Object.keys(err.fieldErrors).length ? null : err.message);
      } else setError(t.common.genericError);
    } finally {
      setBusy(false);
    }
  }
  const feedback = (
    <>
      {error && <Alert>{error}</Alert>}
      {message && <Alert tone="success">{message}</Alert>}
    </>
  );
  return { busy, run, fieldErrors, feedback };
}

export default function AccountPage() {
  return (
    <RequireAuth>
      <Account />
    </RequireAuth>
  );
}

function Account() {
  const { user } = useAuth();
  const { t } = useI18n();
  const a = t.account;
  if (!user) return null;
  return (
    <div className="mx-auto w-full max-w-xl space-y-6">
      <div className="flex items-center justify-between gap-3">
        <h1 className="font-headline-md text-headline-md tracking-tight text-on-surface">{a.title}</h1>
        <Link href={homePathForRole(user.role)} className={btnSecondary}>
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          {a.back}
        </Link>
      </div>
      <ProfileSection user={user} />
      <PhoneSection user={user} />
      <PasswordSection />
    </div>
  );
}

function ProfileSection({ user }: { user: User }) {
  const { t } = useI18n();
  const a = t.account;
  const { updateUser } = useAuth();
  const [name, setName] = useState(user.full_name);
  const [email, setEmail] = useState(user.email ?? "");
  const { busy, run, fieldErrors, feedback } = useAction();
  return (
    <section className={section} aria-label={a.profileTitle}>
      <h2 className="font-title-lg text-title-lg text-on-surface">{a.profileTitle}</h2>
      <form
        className="mt-4 space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          run(async () => {
            updateUser(await updateProfile({ full_name: name.trim(), email: email.trim() || null }));
            return a.profileSaved;
          });
        }}
      >
        {feedback}
        <FormField id="acc-name" label={a.fullName} error={fieldErrors.full_name}>
          <input id="acc-name" required value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
        </FormField>
        <FormField id="acc-email" label={a.email} error={fieldErrors.email}>
          <input id="acc-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
        </FormField>
        <button type="submit" disabled={busy} className={btnPrimary}>
          {a.saveProfile}
        </button>
      </form>
    </section>
  );
}

function PhoneSection({ user }: { user: User }) {
  const { t } = useI18n();
  const a = t.account;
  const { updateUser } = useAuth();
  const [sent, setSent] = useState(false);
  const [code, setCode] = useState("");
  const { busy, run, fieldErrors, feedback } = useAction();
  return (
    <section className={section} aria-label={a.phoneTitle}>
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="font-title-lg text-title-lg text-on-surface">{a.phoneTitle}</h2>
        <Chip tone={user.phone_verified ? "success" : "warning"}>
          {user.phone_verified ? a.phoneVerified : a.phoneNotVerified}
        </Chip>
      </div>
      <p className="mt-1 font-body-md text-body-md text-on-surface">{user.phone_number}</p>
      {!user.phone_verified && (
        <div className="mt-4 space-y-4">
          <p className="font-body-sm text-body-sm text-on-surface-variant">{a.phoneHint}</p>
          {feedback}
          {sent && (
            <FormField id="acc-code" label={a.code} error={fieldErrors.code}>
              <input
                id="acc-code"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                className={`${inputClass} tracking-[0.4em]`}
              />
            </FormField>
          )}
          <div className="flex flex-wrap gap-3">
            {sent && (
              <button
                type="button"
                disabled={busy || code.length !== 6}
                onClick={() =>
                  run(async () => {
                    updateUser(await confirmPhoneCode(code));
                    return a.phoneDone;
                  })
                }
                className={btnPrimary}
              >
                {a.verify}
              </button>
            )}
            <button
              type="button"
              disabled={busy}
              onClick={() =>
                run(async () => {
                  await requestPhoneCode();
                  setSent(true);
                  return a.codeSent;
                })
              }
              className={sent ? btnSecondary : btnPrimary}
            >
              {sent ? a.resendCode : a.sendCode}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

function PasswordSection() {
  const { t } = useI18n();
  const a = t.account;
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const { busy, run, fieldErrors, feedback } = useAction();
  return (
    <section className={section} aria-label={a.passwordTitle}>
      <h2 className="font-title-lg text-title-lg text-on-surface">{a.passwordTitle}</h2>
      <form
        className="mt-4 space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          run(async () => {
            await changePassword(current, next);
            setCurrent("");
            setNext("");
            return a.passwordChanged;
          });
        }}
      >
        {feedback}
        <PasswordField
          id="acc-current"
          label={a.currentPassword}
          value={current}
          onChange={setCurrent}
          autoComplete="current-password"
          error={fieldErrors.current_password}
        />
        <PasswordField
          id="acc-new"
          label={a.newPassword}
          value={next}
          onChange={setNext}
          autoComplete="new-password"
          error={fieldErrors.new_password}
        />
        <button type="submit" disabled={busy || !current || !next} className={btnPrimary}>
          {a.changePassword}
        </button>
      </form>
    </section>
  );
}
