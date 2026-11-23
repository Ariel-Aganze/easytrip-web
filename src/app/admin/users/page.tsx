"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { ApiError } from "@/lib/api-client";
import { fmtDate } from "@/lib/format";
import { usePagedList } from "@/lib/usePagedList";
import { inputClass } from "@/features/auth/fieldStyles";
import { Alert, Chip, EmptyState, ErrorState, FormField, ListSkeleton, Modal, PageHeader, useErrorMessage } from "@/components/ui";
import { FilterBar, SearchFilter, SelectFilter } from "@/components/ui/filters";
import { btnPrimary, btnSecondary, btnSmall, card } from "@/components/ui/styles";
import LoadMoreButton from "@/components/ui/LoadMoreButton";
import {
  activateUser,
  createStaffUser,
  listUsers,
  nextPage,
  suspendUser,
  type AdminUser,
  type Role,
} from "@/features/admin/api/backoffice.api";

const ROLES: Role[] = ["CUSTOMER", "OPERATOR", "AGENT", "ADMIN"];

export default function AdminUsersPage() {
  const { t, locale } = useI18n();
  const u = t.admin.users;
  const errorMessage = useErrorMessage();
  const [role, setRole] = useState("");
  const [active, setActive] = useState("");
  const [q, setQ] = useState("");
  const [adding, setAdding] = useState(false);
  const [busy, setBusy] = useState<number | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const users = usePagedList(`users:${role}:${active}:${q}`, (signal) =>
    listUsers({ role, is_active: active, q }, signal),
  );

  async function toggle(user: AdminUser) {
    let reason = "";
    if (user.is_active) {
      const answer = window.prompt(u.suspendPrompt);
      if (answer === null) return;
      reason = answer;
    }
    setBusy(user.id);
    setActionError(null);
    try {
      const updated = user.is_active ? await suspendUser(user.id, reason) : await activateUser(user.id);
      users.replace((r) => r.id === user.id, updated);
    } catch (err) {
      setActionError(errorMessage(err));
    } finally {
      setBusy(null);
    }
  }

  const roleLabel = (r: Role) => u[`role${r}`];

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        title={u.title}
        subtitle={u.subtitle}
        action={
          <button type="button" onClick={() => setAdding(true)} className={btnPrimary}>
            <span className="material-symbols-outlined text-[18px]">person_add</span>
            {u.add}
          </button>
        }
      />
      <FilterBar>
        <SelectFilter
          id="f-role"
          label={u.role}
          value={role}
          onChange={setRole}
          allLabel={u.allRoles}
          options={ROLES.map((r) => ({ value: r, label: roleLabel(r) }))}
        />
        <SelectFilter
          id="f-active"
          label={u.status}
          value={active}
          onChange={setActive}
          options={[
            { value: "true", label: u.active },
            { value: "false", label: u.suspended },
          ]}
        />
        <SearchFilter id="f-q" label={t.common.search} placeholder={u.searchPlaceholder} onSearch={setQ} />
      </FilterBar>

      {actionError && (
        <div className="mt-4">
          <Alert>{actionError}</Alert>
        </div>
      )}

      {users.status === "loading" ? (
        <ListSkeleton />
      ) : users.status === "error" ? (
        <ErrorState error={users.error} onRetry={users.reload} />
      ) : users.items.length === 0 ? (
        <EmptyState icon="group" text={u.empty} />
      ) : (
        <>
          <ul className="mt-6 space-y-3">
            {users.items.map((user) => (
              <li key={user.id} className={card}>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="truncate font-title-lg text-[16px] text-on-surface">{user.full_name}</p>
                      <Chip tone="info">{roleLabel(user.role)}</Chip>
                      <Chip tone={user.is_active ? "success" : "danger"}>{user.is_active ? u.active : u.suspended}</Chip>
                      {user.phone_verified && <Chip>{u.verified}</Chip>}
                      {!user.has_usable_password && <Chip tone="warning">{u.noPassword}</Chip>}
                    </div>
                    <p className="truncate font-body-sm text-body-sm text-on-surface-variant">
                      {user.phone_number}
                      {user.email ? ` · ${user.email}` : ""} · {u.joined} {fmtDate(user.date_joined, locale)} · {u.lastLogin}{" "}
                      {user.last_login ? fmtDate(user.last_login, locale) : u.never}
                    </p>
                  </div>
                  <button type="button" disabled={busy === user.id} onClick={() => toggle(user)} className={btnSmall}>
                    <span className="material-symbols-outlined text-[18px]">{user.is_active ? "block" : "check_circle"}</span>
                    {user.is_active ? u.suspend : u.activate}
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <LoadMoreButton next={users.next} fetchNext={(n) => nextPage<AdminUser>(n)} onLoaded={users.append} />
        </>
      )}

      {adding && (
        <AddStaffModal
          onClose={() => setAdding(false)}
          onCreated={() => {
            setAdding(false);
            users.reload();
          }}
        />
      )}
    </div>
  );
}

function AddStaffModal({ onClose, onCreated }: { onClose: () => void; onCreated: () => void }) {
  const { t } = useI18n();
  const u = t.admin.users;
  const [form, setForm] = useState({ full_name: "", phone_number: "+243", email: "", role: "AGENT", password: "" });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: e.target.value });

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError(null);
    setFieldErrors({});
    try {
      await createStaffUser({
        full_name: form.full_name.trim(),
        phone_number: form.phone_number.replace(/\s+/g, ""),
        email: form.email.trim() || undefined,
        role: form.role as "AGENT" | "ADMIN",
        password: form.password || undefined,
      });
      onCreated();
    } catch (err) {
      if (err instanceof ApiError) {
        setFieldErrors(err.fieldErrors);
        setError(Object.keys(err.fieldErrors).length ? null : err.message);
      } else setError(t.common.genericError);
      setSaving(false);
    }
  }

  return (
    <Modal title={u.addTitle} onClose={onClose}>
      <form onSubmit={submit} className="mt-5 space-y-4">
        {error && <Alert>{error}</Alert>}
        <FormField id="s-name" label={u.fullName} error={fieldErrors.full_name}>
          <input id="s-name" required value={form.full_name} onChange={set("full_name")} className={inputClass} />
        </FormField>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField id="s-phone" label={u.phone} error={fieldErrors.phone_number}>
            <input id="s-phone" type="tel" required value={form.phone_number} onChange={set("phone_number")} className={inputClass} />
          </FormField>
          <FormField id="s-role" label={u.role} error={fieldErrors.role}>
            <select id="s-role" value={form.role} onChange={set("role")} className={inputClass}>
              <option value="AGENT">{u.roleAGENT}</option>
              <option value="ADMIN">{u.roleADMIN}</option>
            </select>
          </FormField>
        </div>
        <FormField id="s-email" label={u.email} error={fieldErrors.email}>
          <input id="s-email" type="email" value={form.email} onChange={set("email")} className={inputClass} />
        </FormField>
        <FormField id="s-password" label={u.password} hint={u.passwordHint} error={fieldErrors.password}>
          <input
            id="s-password"
            type="password"
            autoComplete="new-password"
            value={form.password}
            onChange={set("password")}
            className={inputClass}
          />
        </FormField>
        <div className="flex justify-end gap-3 pt-2">
          <button type="button" onClick={onClose} className={btnSecondary}>
            {t.common.cancel}
          </button>
          <button type="submit" disabled={saving} className={btnPrimary}>
            {saving ? t.common.saving : u.create}
          </button>
        </div>
      </form>
    </Modal>
  );
}
