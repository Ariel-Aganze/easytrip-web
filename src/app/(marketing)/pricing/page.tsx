import type { Metadata } from "next";
import FinalCta from "@/features/marketing/components/FinalCta";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "EASYTRIP pricing for operators — no listing or subscription fees, just one clear commission when you sell a seat, paid out automatically to Mobile Money.",
};

const included = [
  { icon: "sell", title: "No listing fees", desc: "Publish as many trips and vehicles as you like — free." },
  { icon: "event_repeat", title: "No subscription", desc: "No monthly charge. You only pay when you make a sale." },
  { icon: "payments", title: "Automatic payouts", desc: "Your share lands on your Mobile Money after every confirmed booking." },
  { icon: "insights", title: "Dashboard included", desc: "Bookings, revenue, payouts and manifests, at no extra cost." },
];

const faqs = [
  { q: "What does it cost to list my trips?", a: "Nothing. There are no listing fees and no subscription — you can register your vehicles and publish trips for free." },
  { q: "When do you take a commission?", a: "Only when a seat actually sells. The commission is deducted from the ticket price automatically — never billed separately." },
  { q: "How much is the commission?", a: "10% by default. It can be adjusted by country, route or operator as we agree commercial terms with you." },
  { q: "How and when do I get paid?", a: "Automatically to your registered Mobile Money account after each confirmed sale — no bank transfer, no waiting for a manual payout." },
  { q: "What happens with refunds?", a: "If a trip is cancelled, or a passenger cancels within the policy, the refund is handled automatically and the commission is adjusted accordingly." },
];

export default function PricingPage() {
  return (
    <>
      {/* header */}
      <section className="border-b border-outline-variant/20 bg-surface py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-6 text-center md:px-12">
          <span className="inline-block rounded-full border border-primary/20 bg-primary-fixed/40 px-3.5 py-1.5 font-label-sm text-label-sm text-on-primary-fixed-variant">
            Pricing
          </span>
          <h1 className="mt-3 font-display-xl text-headline-lg tracking-tight text-on-surface md:text-display-xl">
            You keep more. One clear commission.
          </h1>
          <p className="mt-4 font-body-lg text-body-lg text-on-surface-variant">
            No listing fees, no monthly subscription. EASYTRIP takes a small percentage only when you
            sell a seat — the rest is yours, paid out automatically.
          </p>
        </div>
      </section>

      {/* explainer + fare split */}
      <section className="bg-surface py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:px-12 lg:grid-cols-2">
          <div className="space-y-5">
            <h2 className="font-headline-md text-headline-md tracking-tight text-on-surface">
              How the split works
            </h2>
            <p className="max-w-lg font-body-md text-body-md text-on-surface-variant">
              The traveller pays the ticket price you set. When the sale is confirmed, EASYTRIP keeps
              its commission and the rest is sent to your Mobile Money — instantly and transparently.
              You always know exactly what you&apos;ll receive before you publish a trip.
            </p>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Rates may vary by country and route. No hidden fees, ever.
            </p>
          </div>

          {/* fare split card */}
          <div className="rounded-3xl border border-outline-variant/40 bg-surface-container-lowest p-8 shadow-sm">
            <div className="flex items-baseline justify-between">
              <span className="font-body-sm text-body-sm text-on-surface-variant">A $20 ticket</span>
              <span className="font-title-lg text-[14px] font-semibold text-on-surface-variant">
                10% commission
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
                  to the operator
                </div>
              </div>
              <div className="rounded-2xl bg-secondary-fixed p-4">
                <div className="font-headline-md text-headline-md font-bold text-on-secondary-fixed">
                  $2.00
                </div>
                <div className="mt-0.5 font-body-sm text-body-sm text-on-surface-variant">
                  platform commission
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
            What&apos;s included
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {included.map((f) => (
              <div key={f.title} className="rounded-2xl border border-outline-variant/40 bg-surface p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-surface-container text-primary">
                  <span className="material-symbols-outlined text-[24px]">{f.icon}</span>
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
            Pricing questions
          </h2>
          <div className="space-y-3">
            {faqs.map((f) => (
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