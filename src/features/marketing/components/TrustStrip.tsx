"use client";

import { useI18n } from "@/i18n/I18nProvider";

// Structure stays in code; the words come from the dictionary.
const countryCodes = ["CD", "RW", "UG", "KE"] as const;
const highlightIcons = ["public", "hub", "smartphone", "qr_code_2"];
const partners = ["M-Pesa", "Airtel Money", "Orange Money", "MTN MoMo"];

export default function TrustStrip() {
  const { t } = useI18n();

  return (
    <section className="border-b border-outline-variant/20 bg-surface-container-lowest py-12">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {/* heading + country badges */}
        <div className="flex flex-col justify-between gap-6 border-b border-outline-variant/20 pb-10 md:flex-row md:items-center">
          <div>
            <h2 className="font-title-lg text-title-lg text-on-surface">{t.trust.heading}</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">{t.trust.subheading}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {countryCodes.map((code) => (
              <span
                key={code}
                className="inline-flex items-center gap-2 rounded-full border border-outline-variant/40 bg-surface-container px-3 py-1.5 font-label-md text-label-md text-on-surface"
              >
                <span className="rounded bg-primary/10 px-1.5 py-0.5 text-[11px] font-bold text-primary">
                  {code}
                </span>
                {t.trust.countries[code]}
              </span>
            ))}
          </div>
        </div>

        {/* honest value tiles */}
        <div className="grid grid-cols-2 gap-6 pt-10 lg:grid-cols-4">
          {t.trust.highlights.map((h, i) => (
            <div key={h.title} className="flex flex-col">
              <span className="material-symbols-outlined text-[28px] text-primary">
                {highlightIcons[i]}
              </span>
              <span className="mt-2 font-label-lg text-label-lg text-on-surface">{h.title}</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">{h.desc}</span>
            </div>
          ))}
        </div>

        {/* mobile money partners */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-outline-variant/10 pt-8 sm:flex-row">
          <span className="font-label-sm text-label-sm text-on-surface-variant">
            {t.trust.partnersLabel}
          </span>
          <div className="flex flex-wrap items-center gap-6">
            {partners.map((p) => (
              <span key={p} className="font-title-lg text-title-lg font-bold text-on-surface-variant">
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}