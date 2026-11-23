"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { ApiError } from "@/lib/api-client";
import PhoneField from "@/features/auth/PhoneField";
import { addAgent, listAgents, revokeAgent } from "@/features/operator/api/agents.api";
import type { AgentMembership, AgentMembershipStatus } from "@/features/operator/agents.types";

type Load = "loading" | "ready" | "setup" | "error";

const statusChip: Record<AgentMembershipStatus, string> = {
  ACTIVE: "bg-primary-fixed/60 text-on-primary-fixed-variant",
  REVOKED: "bg-surface-container text-on-surface-variant",
};

export default function OperatorAgentsPage() {
  const { t, locale } = useI18n();
  const a = t.operator.agents;

  const [load, setLoad] = useState<Load>("loading");
  const [agents, setAgents] = useState<AgentMembership[]>([]);
  const [reloadKey, setReloadKey] = useState(0);

  const [phone, setPhone] = useState("");
  const [phoneKey, setPhoneKey] = useState(0); // reset the PhoneField after a successful add
  const [adding, setAdding] = useState(false);
  const [addError, setAddError] = useState<string | null>(null);

  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [revokingId, setRevokingId] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    listAgents(controller.signal)
      .then((rows) => {
        if (!active) return;
        setAgents(rows);
        setLoad("ready");
      })
      .catch((err) => {
        if (!active) return;
        if (err instanceof ApiError && err.status === 404) setLoad("setup");
        else setLoad("error");
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [reloadKey]);

  const statusLabel = (st: AgentMembershipStatus) => (st === "ACTIVE" ? a.statusActive : a.statusRevoked);

  const fmtDate = (iso: string) =>
    new Date(iso).toLocaleDateString(locale === "fr" ? "fr-FR" : "en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  async function handleAdd(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAddError(null);
    setAdding(true);
    try {
      const created = await addAgent(phone);
      setAgents((prev) => [created, ...prev]);
      setPhone("");
      setPhoneKey((k) => k + 1);
    } catch (err) {
      setAddError(err instanceof ApiError ? err.message : a.addError);
    } finally {
      setAdding(false);
    }
  }

  async function handleRevoke(id: string) {
    setRevokingId(id);
    try {
      const updated = await revokeAgent(id);
      setAgents((prev) => prev.map((x) => (x.id === id ? updated : x)));
      setConfirmId(null);
    } catch {
      /* leave the row as-is on a transient failure */
    } finally {
      setRevokingId(null);
    }
  }

  const heading = (
    <div>
      <h1 className="font-headline-md text-headline-md tracking-tight text-on-surface">{a.title}</h1>
      <p className="mt-1 font-body-md text-body-md text-on-surface-variant">{a.subtitle}</p>
    </div>
  );

  if (load === "loading") {
    return (
      <div className="mx-auto max-w-3xl">
        {heading}
        <div className="mt-6 space-y-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-20 animate-pulse rounded-2xl border border-outline-variant/40 bg-surface-container" />
          ))}
        </div>
      </div>
    );
  }

  if (load === "setup") {
    return (
      <div className="mx-auto max-w-3xl">
        {heading}
        <div className="mt-6 flex flex-col items-center rounded-3xl border border-dashed border-outline-variant/50 bg-surface px-6 py-16 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-surface-container text-primary">
            <span className="material-symbols-outlined text-[28px]">store</span>
          </span>
          <h2 className="mt-5 font-title-lg text-title-lg text-on-surface">{a.setupTitle}</h2>
          <p className="mt-1 max-w-sm font-body-md text-body-md text-on-surface-variant">{a.setupText}</p>
          <Link
            href="/operator/settings"
            className="mt-6 rounded-full bg-primary px-5 py-2.5 font-label-lg text-label-lg text-on-primary transition-colors hover:bg-primary-container"
          >
            {a.goToSettings}
          </Link>
        </div>
      </div>
    );
  }

  if (load === "error") {
    return (
      <div className="mx-auto max-w-3xl">
        {heading}
        <div className="mt-6 flex flex-col items-center rounded-2xl border border-outline-variant/40 bg-surface p-10 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-error/10 text-error">
            <span className="material-symbols-outlined text-[28px]">error</span>
          </span>
          <p className="mt-5 font-body-md text-body-md text-on-surface-variant">{a.loadError}</p>
          <button
            type="button"
            onClick={() => {
              setLoad("loading");
              setReloadKey((k) => k + 1);
            }}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-outline-variant/60 px-5 py-2.5 font-label-lg text-label-lg text-on-surface transition-colors hover:border-primary hover:text-primary"
          >
            <span className="material-symbols-outlined text-[18px]">refresh</span>
            {a.retry}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      {heading}

      {/* add agent */}
      <div className="mt-6 rounded-3xl border border-outline-variant/40 bg-surface p-5 md:p-6">
        <h2 className="font-title-lg text-title-lg text-on-surface">{a.addTitle}</h2>
        <p className="mt-1 flex items-start gap-2 font-body-sm text-body-sm text-on-surface-variant">
          <span className="material-symbols-outlined text-[18px]">info</span>
          {a.hint}
        </p>

        {addError && (
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-error/30 bg-error/5 px-4 py-3 font-body-sm text-body-sm text-error">
            <span className="material-symbols-outlined text-[18px]">error</span>
            {addError}
          </div>
        )}

        <form onSubmit={handleAdd} className="mt-4 space-y-4">
          <PhoneField key={phoneKey} id="agent-phone" label={a.phoneLabel} onChange={setPhone} />
          <button
            type="submit"
            disabled={adding}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-label-lg text-label-lg text-on-primary transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span className="material-symbols-outlined text-[18px]">person_add</span>
            {adding ? a.adding : a.add}
          </button>
        </form>
      </div>

      {/* list */}
      {agents.length === 0 ? (
        <div className="mt-6 rounded-3xl border border-dashed border-outline-variant/50 bg-surface px-6 py-16 text-center">
          <span className="flex mx-auto h-14 w-14 items-center justify-center rounded-2xl bg-surface-container text-primary">
            <span className="material-symbols-outlined text-[28px]">badge</span>
          </span>
          <p className="mt-4 font-body-md text-body-md text-on-surface-variant">{a.empty}</p>
        </div>
      ) : (
        <ul className="mt-6 space-y-3">
          {agents.map((agent) => (
            <li key={agent.id} className="rounded-2xl border border-outline-variant/40 bg-surface p-4 md:p-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface-container text-primary">
                  <span className="material-symbols-outlined text-[22px]">badge</span>
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="truncate font-title-lg text-[16px] text-on-surface">{agent.agent_name}</p>
                    <span className={`shrink-0 rounded-full px-2.5 py-0.5 font-label-sm text-label-sm ${statusChip[agent.status]}`}>
                      {statusLabel(agent.status)}
                    </span>
                  </div>
                  <p className="truncate font-body-sm text-body-sm text-on-surface-variant">
                    {agent.agent_phone} · {a.addedOn} {fmtDate(agent.created_at)}
                  </p>
                </div>

                {agent.status === "ACTIVE" &&
                  (confirmId === agent.id ? (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleRevoke(agent.id)}
                        disabled={revokingId === agent.id}
                        className="rounded-full bg-error px-3 py-1.5 font-label-sm text-label-sm text-on-primary disabled:opacity-60"
                      >
                        {a.yes}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmId(null)}
                        className="rounded-full border border-outline-variant/60 px-3 py-1.5 font-label-sm text-label-sm text-on-surface-variant"
                      >
                        {a.cancel}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmId(agent.id)}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-outline-variant/60 px-3.5 py-1.5 font-label-sm text-label-sm text-on-surface-variant transition-colors hover:border-error hover:text-error"
                    >
                      <span className="material-symbols-outlined text-[18px]">person_remove</span>
                      {a.revoke}
                    </button>
                  ))}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}