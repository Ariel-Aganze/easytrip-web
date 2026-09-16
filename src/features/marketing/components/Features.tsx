"use client";

import { useI18n } from "@/i18n/I18nProvider";

// Icons stay in code (they map 1:1 to the dictionary items by index).
const icons = [
  "hub",
  "airline_seat_recline_extra",
  "qr_code_2",
  "verified_user",
  "star",
  "swap_horiz",
];

export default function Features() {
  const { t } = useI18n();

  return (
    <section className="border-y border-outline-variant/20 bg-surface-container-lowest py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-16 max-w-2xl space-y-3">
          <span className="inline-block rounded-full border border-primary/20 bg-primary-fixed/40 px-3.5 py-1.5 font-label-sm text-label-sm text-on-primary-fixed-variant">
            {t.features.eyebrow}
          </span>
          <h2 className="font-headline-lg text-headline-lg tracking-tight text-on-surface">
            {t.features.title}
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">{t.features.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {t.features.items.map((f, i) => (
            <div
              key={f.title}
              className="rounded-2xl border border-outline-variant/40 bg-surface p-8 transition-colors hover:border-primary"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-surface-container text-primary">
                <span className="material-symbols-outlined text-[24px]">{icons[i]}</span>
              </div>
              <h3 className="mb-2 font-title-lg text-title-lg text-on-surface">{f.title}</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}