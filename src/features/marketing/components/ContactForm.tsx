"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";

const countryCodes = ["CD", "RW", "UG", "KE"] as const;

const inputClass =
  "w-full rounded-xl border border-outline-variant/40 bg-surface px-4 py-3 text-[15px] text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary";

export default function ContactForm() {
  const { t } = useI18n();
  const [operatorType, setOperatorType] = useState<"company" | "individual">("company");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Later: POST the collected fields to the Django enquiry endpoint,
    // then set submitted(true) only on success.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-3xl border border-outline-variant/40 bg-surface-container-lowest p-8 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary-fixed/40 text-primary">
          <span className="material-symbols-outlined text-[28px]">check_circle</span>
        </div>
        <h3 className="mt-4 font-headline-md text-headline-md text-on-surface">{t.contactForm.sentTitle}</h3>
        <p className="mt-2 font-body-md text-body-md text-on-surface-variant">{t.contactForm.sentBody}</p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 rounded-full border border-outline-variant/60 px-6 py-2.5 font-label-lg text-label-lg text-on-surface transition-colors hover:border-primary hover:text-primary"
        >
          {t.contactForm.sendAnother}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-3xl border border-outline-variant/40 bg-surface-container-lowest p-6 shadow-sm md:p-8"
    >
      {/* operator type toggle */}
      <div>
        <label className="mb-2 block font-label-sm text-label-sm text-on-surface-variant">
          {t.contactForm.iAmA}
        </label>
        <div className="flex gap-2">
          {(["company", "individual"] as const).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setOperatorType(type)}
              aria-pressed={operatorType === type}
              className={`flex-1 rounded-full px-4 py-2.5 font-label-md text-label-md transition-colors ${
                operatorType === type
                  ? "bg-on-surface text-on-primary"
                  : "bg-surface-container-low text-on-surface-variant hover:text-on-surface"
              }`}
            >
              {type === "company" ? t.contactForm.company : t.contactForm.individual}
            </button>
          ))}
        </div>
      </div>

      {/* name */}
      <div>
        <label htmlFor="fullName" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
          {operatorType === "company" ? t.contactForm.companyName : t.contactForm.fullName}
        </label>
        <input
          id="fullName"
          name="fullName"
          type="text"
          required
          placeholder={
            operatorType === "company"
              ? t.contactForm.companyPlaceholder
              : t.contactForm.namePlaceholder
          }
          className={inputClass}
        />
      </div>

      {/* country */}
      <div>
        <label htmlFor="country" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
          {t.contactForm.country}
        </label>
        <select id="country" name="country" required defaultValue="" className={inputClass}>
          <option value="" disabled>
            {t.contactForm.selectCountry}
          </option>
          {countryCodes.map((code) => (
            <option key={code} value={code}>
              {t.contactForm.countries[code]}
            </option>
          ))}
        </select>
      </div>

      {/* phone + email */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
            {t.contactForm.phone}
          </label>
          <input id="phone" name="phone" type="tel" required placeholder="+243 …" className={inputClass} />
        </div>
        <div>
          <label htmlFor="email" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
            {t.contactForm.email} <span className="text-outline">{t.contactForm.optional}</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder={t.contactForm.emailPlaceholder}
            className={inputClass}
          />
        </div>
      </div>

      {/* message */}
      <div>
        <label htmlFor="message" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
          {t.contactForm.message}
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          placeholder={t.contactForm.messagePlaceholder}
          className={inputClass}
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-full bg-primary py-3.5 font-title-lg text-[16px] text-on-primary shadow-md transition-colors hover:bg-primary-container active:scale-[0.98]"
      >
        {t.contactForm.send}
      </button>
    </form>
  );
}