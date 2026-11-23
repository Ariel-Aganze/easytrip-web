"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import CancellationPolicyCard from "@/features/operator/components/CancellationPolicyCard";
import { ApiError } from "@/lib/api-client";
import { getMyOperator } from "@/features/operator/api/operators.api";
import { listCountries, listCurrencies } from "@/features/geo/api/geo.api";
import type { Operator } from "@/features/operator/types";
import type { Country, Currency } from "@/features/geo/types";
import OperatorStatusCard from "@/features/operator/components/OperatorStatusCard";
import OperatorProfileForm from "@/features/operator/components/OperatorProfileForm";
import PayoutAccounts from "@/features/operator/components/PayoutAccounts";
import OperatorDocuments from "@/features/operator/components/OperatorDocuments";
type Load = "loading" | "ready" | "error";

export default function OperatorSettingsPage() {
  const { t } = useI18n();
  const s = t.operator.settings;

  const [load, setLoad] = useState<Load>("loading");
  const [operator, setOperator] = useState<Operator | null>(null);
  const [countries, setCountries] = useState<Country[]>([]);
  const [currencies, setCurrencies] = useState<Currency[]>([]);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    // The operator profile is a 404 until it exists — treat that as "no profile yet".
    const opPromise = getMyOperator(controller.signal).catch((err) => {
      if (err instanceof ApiError && err.status === 404) return null;
      throw err;
    });

    Promise.all([opPromise, listCountries(controller.signal), listCurrencies(controller.signal)])
      .then(([op, c, cur]) => {
        if (!active) return;
        setOperator(op);
        setCountries(c);
        setCurrencies(cur);
        setLoad("ready");
      })
      .catch(() => {
        if (active) setLoad("error");
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [reloadKey]);

  const heading = (
    <h1 className="font-headline-md text-headline-md tracking-tight text-on-surface">{s.title}</h1>
  );

  if (load === "loading") {
    return (
      <div className="mx-auto max-w-3xl">
        {heading}
        <div className="mt-6 space-y-6">
          <div className="h-28 animate-pulse rounded-2xl border border-outline-variant/40 bg-surface-container" />
          <div className="h-96 animate-pulse rounded-2xl border border-outline-variant/40 bg-surface-container" />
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
          <p className="mt-5 font-body-md text-body-md text-on-surface-variant">{s.loadError}</p>
          <button
            type="button"
            onClick={() => {
              setLoad("loading");
              setReloadKey((k) => k + 1);
            }}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-outline-variant/60 px-5 py-2.5 font-label-lg text-label-lg text-on-surface transition-colors hover:border-primary hover:text-primary"
          >
            <span className="material-symbols-outlined text-[18px]">refresh</span>
            {s.retry}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      {heading}
      <div className="mt-6 space-y-6">
        {operator && <OperatorStatusCard operator={operator} onUpdated={setOperator} />}
        <OperatorProfileForm operator={operator} countries={countries} onSaved={setOperator} />
        {operator && <PayoutAccounts currencies={currencies} />}
        {operator && <OperatorDocuments />}
        {operator?.status === "APPROVED" && <CancellationPolicyCard />}
      </div>
    </div>
  );
}