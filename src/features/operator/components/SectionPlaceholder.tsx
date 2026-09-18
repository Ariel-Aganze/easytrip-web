"use client";

import { useI18n } from "@/i18n/I18nProvider";
import type { OperatorNavKey } from "@/features/operator/nav";

// A clean empty state for portal sections we haven't built yet, so every nav
// item resolves to a real, on-brand page instead of a 404.
export default function SectionPlaceholder({
  section,
  icon,
}: {
  section: OperatorNavKey;
  icon: string;
}) {
  const { t } = useI18n();

  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="font-headline-md text-headline-md tracking-tight text-on-surface">
        {t.operator.nav[section]}
      </h1>

      <div className="mt-8 flex flex-col items-center justify-center rounded-3xl border border-dashed border-outline-variant/50 bg-surface px-6 py-20 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-surface-container text-primary">
          <span className="material-symbols-outlined text-[28px]">{icon}</span>
        </span>
        <h2 className="mt-5 font-title-lg text-title-lg text-on-surface">{t.operator.soonTitle}</h2>
        <p className="mt-1 max-w-sm font-body-md text-body-md text-on-surface-variant">
          {t.operator.soonText}
        </p>
      </div>
    </div>
  );
}