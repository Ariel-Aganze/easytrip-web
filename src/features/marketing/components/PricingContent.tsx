// 📄 src/features/marketing/components/PricingContent.tsx   → NEW FILE
"use client";

import { useI18n } from "@/i18n/I18nProvider";
import FinalCta from "@/features/marketing/components/FinalCta";

const includedIcons = ["sell", "event_repeat", "payments", "insights"];

export default function PricingContent() {
  const { t } = useI18n();

  return (
    <>
      {/* header */}
      <section className="border-b border-outline-variant/20 bg-surface py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-6 text-center md:px-12">
          <span className="inline-block rounded-full border border-primary/20 bg-primary-fixed/40 px-3.5 py-1.5 font-label-sm text-label-sm text-on-primary-fixed-variant">
            {t.pricing.eyebrow}
          </span>
          <h1 className="mt-3 font-display-xl text-headline-lg tracking-tight text-on-surface md:text-display-xl">
            {t.pricing.title}
          </h1>
          <p className="mt-4 font-body-lg text-body-lg text-on-surface-variant">{t.pricing.subtitle}</p>
        </div>
      </section>

      {/* explainer + fare split */}
      <section className="bg-surface py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:px-12 lg:grid-cols-2">
          <div className="space-y-5">
            <h2 className="font-headline-md text-headline-md tracking-tight text-on-surface">
              {t.pricing.splitTitle}
            </h2>
            <p className="max-w-lg font-body-md text-body-md text-on-surface-variant">
              {t.pricing.splitP1}
            </p>
            <p className="font-body-sm text-body-sm text-on-surface-variant">{t.pricing.splitP2}</p>
          </div>

          {/* fare split card */}
          <div className="rounded-3xl border border-outline-variant/40 bg-surface-container-lowest p-8 shadow-sm">
            <div className="flex items-baseline justify-between">
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                {t.pricing.cardTicket}
              </span>
              <span className="font-title-lg text-[14px] font-semibold text-on-surface-variant">
                {t.pricing.cardCommission}
              </span>
            </div>
            <div className="mt-4 flex h-5 w-full overflow-hidden rounded-full">
              <div className="bg-primary" style={{ width: "90%" }} />
              <div className="bg-secondary-container" style={{ width: "10%" }} />
            </div>
            <div className="mt-5 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-primary-fixed/40 p-4">
                <div className="font-headline-md text-headline-md font-bold text-on-primary-fixed-variant">
                  $18.00
                </div>
                <div className="mt-0.5 font-body-sm text-body-sm text-on-surface-variant">
                  {t.pricing.cardToOperator}
                </div>
              </div>
              <div className="rounded-2xl bg-secondary-fixed p-4">
                <div className="font-headline-md text-headline-md font-bold text-on-secondary-fixed">
                  $2.00
                </div>
                <div className="mt-0.5 font-body-sm text-body-sm text-on-surface-variant">
                  {t.pricing.cardPlatform}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* what's included */}
      <section className="border-y border-outline-variant/20 bg-surface-container-lowest py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <h2 className="mb-10 max-w-2xl font-headline-md text-headline-md tracking-tight text-on-surface">
            {t.pricing.includedTitle}
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.pricing.included.map((f, i) => (
              <div key={f.title} className="rounded-2xl border border-outline-variant/40 bg-surface p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-surface-container text-primary">
                  <span className="material-symbols-outlined text-[24px]">{includedIcons[i]}</span>
                </div>
                <h3 className="mb-1 font-title-lg text-title-lg text-on-surface">{f.title}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* pricing FAQ */}
      <section className="bg-surface py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-6 md:px-12">
          <h2 className="mb-10 text-center font-headline-md text-headline-md tracking-tight text-on-surface">
            {t.pricing.faqTitle}
          </h2>
          <div className="space-y-3">
            {t.pricing.faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-outline-variant/40 bg-surface-container-lowest p-5 [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-title-lg text-title-lg text-on-surface">
                  {f.q}
                  <span className="material-symbols-outlined text-primary transition-transform group-open:rotate-45">
                    add
                  </span>
                </summary>
                <p className="mt-3 font-body-md text-body-md text-on-surface-variant">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}