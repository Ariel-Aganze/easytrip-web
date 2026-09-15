"use client";

import { useState } from "react";

const countries = ["DR Congo", "Rwanda", "Uganda", "Kenya"];

const inputClass =
  "w-full rounded-xl border border-outline-variant/40 bg-surface px-4 py-3 text-[15px] text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary";

export default function ContactForm() {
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
        <h3 className="mt-4 font-headline-md text-headline-md text-on-surface">Message sent</h3>
        <p className="mt-2 font-body-md text-body-md text-on-surface-variant">
          Thanks — our team will get back to you shortly.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 rounded-full border border-outline-variant/60 px-6 py-2.5 font-label-lg text-label-lg text-on-surface transition-colors hover:border-primary hover:text-primary"
        >
          Send another message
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
        <label className="mb-2 block font-label-sm text-label-sm text-on-surface-variant">I am a</label>
        <div className="flex gap-2">
          {(["company", "individual"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setOperatorType(t)}
              aria-pressed={operatorType === t}
              className={`flex-1 rounded-full px-4 py-2.5 font-label-md text-label-md capitalize transition-colors ${
                operatorType === t
                  ? "bg-on-surface text-on-primary"
                  : "bg-surface-container-low text-on-surface-variant hover:text-on-surface"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* name */}
      <div>
        <label htmlFor="fullName" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
          {operatorType === "company" ? "Company name" : "Full name"}
        </label>
        <input
          id="fullName"
          name="fullName"
          type="text"
          required
          placeholder={operatorType === "company" ? "ABC Transport Ltd" : "Your name"}
          className={inputClass}
        />
      </div>

      {/* country */}
      <div>
        <label htmlFor="country" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
          Country
        </label>
        <select id="country" name="country" required defaultValue="" className={inputClass}>
          <option value="" disabled>
            Select your country
          </option>
          {countries.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* phone + email */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
            Phone
          </label>
          <input id="phone" name="phone" type="tel" required placeholder="+243 …" className={inputClass} />
        </div>
        <div>
          <label htmlFor="email" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
            Email <span className="text-outline">(optional)</span>
          </label>
          <input id="email" name="email" type="email" placeholder="you@example.com" className={inputClass} />
        </div>
      </div>

      {/* message */}
      <div>
        <label htmlFor="message" className="mb-1 block font-label-sm text-label-sm text-on-surface-variant">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          placeholder="Tell us about your vehicles and the routes you run…"
          className={inputClass}
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-full bg-primary py-3.5 font-title-lg text-[16px] text-on-primary shadow-md transition-colors hover:bg-primary-container active:scale-[0.98]"
      >
        Send message
      </button>
    </form>
  );
}