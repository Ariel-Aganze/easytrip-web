"use client";

import { useI18n } from "@/i18n/I18nProvider";

// Numbers + icons stay in code; titles/descriptions/tags come from the dictionary.
const meta = [
  { n: "01", icon: "search" },
  { n: "02", icon: "tune" },
  { n: "03", icon: "lock" },
  { n: "04", icon: "qr_code_scanner" },
];

export default function HowItWorks() {
  const { t } = useI18n();

  return (
    <section id="how-it-works" className="relative bg-surface py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto mb-16 max-w-2xl space-y-3 text-center">
          <span className="inline-block rounded-full border border-secondary-container/30 bg-secondary-fixed px-3.5 py-1.5 font-label-sm text-label-sm text-on-secondary-fixed">
            {t.how.eyebrow}
          </span>
          <h2 className="font-headline-lg text-headline-lg tracking-tight text-on-surface">
            {t.how.title}
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">{t.how.subtitle}</p>
        </div>

        <ol className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {t.how.steps.map((s, i) => (
            <li
              key={meta[i].n}
              className="flex flex-col justify-between rounded-2xl border border-outline-variant/40 bg-surface-container-lowest p-8 shadow-sm transition-all duration-200 hover:-translate-y-1"
            >
              <div>
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-surface-container font-title-lg text-title-lg text-primary">
                  {meta[i].n}
                </div>
                <h3 className="mb-3 font-title-lg text-title-lg text-on-surface">{s.title}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">{s.desc}</p>
              </div>
              <div className="mt-6 flex items-center gap-2 border-t border-outline-variant/20 pt-4 font-label-sm text-label-sm text-primary">
                <span className="material-symbols-outlined text-[18px]">{meta[i].icon}</span>
                <span>{s.tag}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}