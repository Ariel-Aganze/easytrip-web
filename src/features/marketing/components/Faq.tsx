const faqs = [
  {
    q: "How do I pay for a trip?",
    a: "With Mobile Money — M-Pesa, Airtel Money, MTN MoMo or Orange Money, depending on your country. No cash at the counter and no card needed.",
  },
  {
    q: "Is my seat guaranteed once I pay?",
    a: "Yes. Your seat is held while you check out and confirmed the moment your payment succeeds. If payment isn't completed in time, the hold is released.",
  },
  {
    q: "Can I cancel and get a refund?",
    a: "Yes, according to the operator's cancellation policy. How much you get back depends on how far ahead of departure you cancel — you'll see the amount before you confirm.",
  },
  {
    q: "How do I board?",
    a: "Open your QR e-ticket in the app and show it at the gate. The operator scans it once to check you in — it can't be reused.",
  },
  {
    q: "I run a transport business — how do I join?",
    a: "Create an operator account, upload your documents to get verified, then add your vehicles and publish trips. Revenue is paid to your Mobile Money automatically.",
  },
  {
    q: "Which countries are supported?",
    a: "We're live in the DRC, Rwanda, Uganda and Kenya, and expanding to more of the region.",
  },
];

export default function Faq() {
  return (
    <section className="bg-surface-container-lowest py-20 md:py-24">
      <div className="mx-auto max-w-3xl px-6 md:px-12">
        <div className="mb-10 space-y-3 text-center">
          <span className="inline-block rounded-full border border-primary/20 bg-primary-fixed/40 px-3.5 py-1.5 font-label-sm text-label-sm text-on-primary-fixed-variant">
            FAQ
          </span>
          <h2 className="font-headline-lg text-headline-lg tracking-tight text-on-surface">
            Questions, answered
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((f) => (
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