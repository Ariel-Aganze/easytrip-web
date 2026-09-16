"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/I18nProvider";

export default function FinalCta() {
  const { t } = useI18n();

  return (
    <section className="bg-surface py-16">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 rounded-3xl border border-outline-variant/40 bg-surface-container-low px-6 py-10 text-center md:flex-row md:px-12 md:text-left">
        <h2 className="max-w-xl font-headline-md text-headline-md tracking-tight text-on-surface">
          {t.finalCta.title}
        </h2>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-full bg-primary px-6 py-3 font-label-lg text-label-lg text-on-primary transition-colors hover:bg-primary-container"
          >
            {t.finalCta.searchTrips}
          </Link>
          <Link
            href="/signup"
            className="rounded-full border border-outline-variant/60 px-6 py-3 font-label-lg text-label-lg text-on-surface transition-colors hover:border-primary hover:text-primary"
          >
            {t.finalCta.becomeOperator}
          </Link>
        </div>
      </div>
    </section>
  );
}