"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { listCities, listCountries, listCurrencies } from "@/features/geo/api/geo.api";
import type { City, Country, Currency } from "@/features/geo/types";

type Load = "loading" | "ready" | "error";

export default function AdminConfigPage() {
  const { t } = useI18n();
  const c = t.admin.config;

  const [load, setLoad] = useState<Load>("loading");
  const [currencies, setCurrencies] = useState<Currency[]>([]);
  const [countries, setCountries] = useState<Country[]>([]);
  const [cities, setCities] = useState<City[]>([]);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    Promise.all([
      listCurrencies(controller.signal),
      listCountries(controller.signal),
      listCities(controller.signal),
    ])
      .then(([curr, cos, cts]) => {
        if (!active) return;
        setCurrencies(curr);
        setCountries(cos);
        setCities(cts);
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

  const countryName = (code: string) => countries.find((x) => x.code === code)?.name ?? code;

  const heading = (
    <div>
      <h1 className="font-headline-md text-headline-md tracking-tight text-on-surface">{c.title}</h1>
      <p className="mt-1 font-body-md text-body-md text-on-surface-variant">{c.subtitle}</p>
    </div>
  );

  if (load === "loading") {
    return (
      <div className="mx-auto max-w-5xl">
        {heading}
        <div className="mt-6 space-y-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-40 animate-pulse rounded-2xl border border-outline-variant/40 bg-surface-container" />
          ))}
        </div>
      </div>
    );
  }

  if (load === "error") {
    return (
      <div className="mx-auto max-w-5xl">
        {heading}
        <div className="mt-6 flex flex-col items-center rounded-2xl border border-outline-variant/40 bg-surface p-10 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-error/10 text-error">
            <span className="material-symbols-outlined text-[28px]">error</span>
          </span>
          <p className="mt-5 font-body-md text-body-md text-on-surface-variant">{c.loadError}</p>
          <button
            type="button"
            onClick={() => {
              setLoad("loading");
              setReloadKey((k) => k + 1);
            }}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-outline-variant/60 px-5 py-2.5 font-label-lg text-label-lg text-on-surface transition-colors hover:border-primary hover:text-primary"
          >
            <span className="material-symbols-outlined text-[18px]">refresh</span>
            {c.retry}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl">
      {heading}

      <div className="mt-4 flex items-start gap-2 rounded-xl border border-outline-variant/40 bg-surface-container-low px-4 py-3">
        <span className="material-symbols-outlined text-[18px] text-on-surface-variant">info</span>
        <p className="font-body-sm text-body-sm text-on-surface-variant">{c.note}</p>
      </div>

      {/* currencies */}
      <Section title={c.currenciesTitle} icon="payments" count={currencies.length} empty={c.empty}>
        <Table
          head={[c.code, c.name, c.symbol, c.decimals]}
          rows={currencies.map((cur) => [cur.code, cur.name, cur.symbol, String(cur.decimal_places)])}
        />
      </Section>

      {/* countries */}
      <Section title={c.countriesTitle} icon="public" count={countries.length} empty={c.empty}>
        <Table
          head={[c.code, c.name, c.callingCode, c.defaultCurrency, c.language]}
          rows={countries.map((co) => [
            co.code,
            co.name,
            co.calling_code,
            co.default_currency ?? "—",
            co.default_language,
          ])}
        />
      </Section>

      {/* cities */}
      <Section title={c.citiesTitle} icon="location_city" count={cities.length} empty={c.empty}>
        <Table head={[c.name, c.country]} rows={cities.map((ci) => [ci.name, countryName(ci.country)])} />
      </Section>
    </div>
  );
}

function Section({
  title,
  icon,
  count,
  empty,
  children,
}: {
  title: string;
  icon: string;
  count: number;
  empty: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-8">
      <div className="flex items-center gap-2">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-surface-container text-primary">
          <span className="material-symbols-outlined text-[20px]">{icon}</span>
        </span>
        <h2 className="font-title-lg text-title-lg text-on-surface">{title}</h2>
        <span className="rounded-full bg-surface-container px-2.5 py-0.5 font-label-sm text-label-sm text-on-surface-variant">
          {count}
        </span>
      </div>
      {count === 0 ? (
        <p className="mt-3 rounded-2xl border border-dashed border-outline-variant/50 bg-surface px-5 py-8 text-center font-body-md text-body-md text-on-surface-variant">
          {empty}
        </p>
      ) : (
        <div className="mt-3 overflow-hidden rounded-2xl border border-outline-variant/40 bg-surface">{children}</div>
      )}
    </section>
  );
}

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-outline-variant/40 bg-surface-container-low">
            {head.map((h) => (
              <th key={h} className="px-4 py-3 font-label-sm text-label-sm text-on-surface-variant">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={ri} className="border-b border-outline-variant/20 last:border-0">
              {row.map((cell, ci) => (
                <td
                  key={ci}
                  className={`px-4 py-3 font-body-md text-body-md ${ci === 0 ? "text-on-surface" : "text-on-surface-variant"}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}