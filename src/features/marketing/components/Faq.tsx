"use client";

import { useI18n } from "@/i18n/I18nProvider";

export default function Faq() {
  const { t } = useI18n();

  return (
    <section className="bg-surface-container-lowest py-20 md:py-24">
      <div className="mx-auto max-w-3xl px-6 md:px-12">
        <div className="mb-10 space-y-3 text-center">
          <span className="inline-block rounded-full border border-primary/20 bg-primary-fixed/40 px-3.5 py-1.5 font-label-sm text-label-sm text-on-primary-fixed-variant">
            {t.faq.eyebrow}
          </span>
          <h2 className="font-headline-lg text-headline-lg tracking-tight text-on-surface">
            {t.faq.title}
          </h2>
        </div>

        <div className="space-y-3">
          {t.faq.items.map((f) => (
            <details
              key={f.q}
              className="group rounded-2xl border border-outline-variant/40 bg-surface p-5 [&_summary::-webkit-details-marker]:hidden"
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
  );
}