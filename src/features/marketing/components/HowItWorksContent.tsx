"use client";

import { useI18n } from "@/i18n/I18nProvider";
import Faq from "@/features/marketing/components/Faq";
import FinalCta from "@/features/marketing/components/FinalCta";

// Icons stay in code, matched to the dictionary steps by index.
const travellerIcons = [
  "search",
  "tune",
  "airline_seat_recline_extra",
  "smartphone",
  "confirmation_number",
  "qr_code_scanner",
];
const operatorIcons = [
  "person_add",
  "verified",
  "directions_bus",
  "event",
  "list_alt",
  "payments",
];

function Journey({
  eyebrow,
  title,
  steps,
  icons,
}: {
  eyebrow: string;
  title: string;
  steps: { title: string; desc: string }[];
  icons: string[];
}) {
  return (
    <div>
      <span className="inline-block rounded-full border border-primary/20 bg-primary-fixed/40 px-3.5 py-1.5 font-label-sm text-label-sm text-on-primary-fixed-variant">
        {eyebrow}
      </span>
      <h2 className="mt-3 font-headline-md text-headline-md tracking-tight text-on-surface">{title}</h2>

      <ol className="mt-8">
        {steps.map((s, i) => (
          <li key={s.title} className="flex gap-5">
            {/* number + connector */}
            <div className="flex flex-col items-center">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-surface-container font-title-lg text-title-lg text-primary">
                {i + 1}
              </span>
              {i < steps.length - 1 && <span className="my-1 w-0.5 flex-1 bg-outline-variant/40" />}
            </div>
            {/* content */}
            <div className="pb-8">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px] text-primary">{icons[i]}</span>
                <h3 className="font-title-lg text-title-lg text-on-surface">{s.title}</h3>
              </div>
              <p className="mt-1 max-w-md font-body-md text-body-md text-on-surface-variant">{s.desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function HowItWorksContent() {
  const { t } = useI18n();

  return (
    <>
      {/* header */}
      <section className="border-b border-outline-variant/20 bg-surface py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-6 text-center md:px-12">
          <h1 className="font-display-xl text-headline-lg tracking-tight text-on-surface md:text-display-xl">
            {t.howPage.title}
          </h1>
          <p className="mt-4 font-body-lg text-body-lg text-on-surface-variant">{t.howPage.subtitle}</p>
        </div>
      </section>

      {/* two journeys */}
      <section className="bg-surface py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:px-12 lg:grid-cols-2 lg:gap-16">
          <Journey
            eyebrow={t.howPage.travellersEyebrow}
            title={t.howPage.travellersTitle}
            steps={t.howPage.travellerSteps}
            icons={travellerIcons}
          />
          <Journey
            eyebrow={t.howPage.operatorsEyebrow}
            title={t.howPage.operatorsTitle}
            steps={t.howPage.operatorSteps}
            icons={operatorIcons}
          />
        </div>
      </section>

      <Faq />
      <FinalCta />
    </>
  );
}