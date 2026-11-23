"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { getMyOperators } from "@/features/agent/api/agent.api";
import type { AgentOperator } from "@/features/agent/types";

type Load = "loading" | "ready" | "error";

export default function AgentOperatorsPage() {
  const { t } = useI18n();
  const a = t.agent.operators;

  const [load, setLoad] = useState<Load>("loading");
  const [operators, setOperators] = useState<AgentOperator[]>([]);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    getMyOperators(controller.signal)
      .then((rows) => {
        if (!active) return;
        setOperators(rows);
        setLoad("ready");
      })
      .catch(() => {
        if (!active) return;
        setLoad("error");
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [reloadKey]);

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

      {operators.length === 0 ? (
        <div className="mt-6 rounded-3xl border border-dashed border-outline-variant/50 bg-surface px-6 py-16 text-center">
          <span className="flex mx-auto h-14 w-14 items-center justify-center rounded-2xl bg-surface-container text-primary">
            <span className="material-symbols-outlined text-[28px]">store</span>
          </span>
          <p className="mt-4 font-body-md text-body-md text-on-surface-variant">{a.empty}</p>
        </div>
      ) : (
        <ul className="mt-6 space-y-3">
          {operators.map((op) => (
            <li key={op.id} className="rounded-2xl border border-outline-variant/40 bg-surface p-4 md:p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface-container text-primary">
                  <span className="material-symbols-outlined text-[22px]">
                    {op.operator_type === "COMPANY" ? "business" : "person"}
                  </span>
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-title-lg text-[16px] text-on-surface">{op.display_name}</p>
                  <p className="truncate font-body-sm text-body-sm text-on-surface-variant">
                    {(op.operator_type === "COMPANY" ? a.typeCompany : a.typeIndividual)} · {op.country}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}