import Link from "next/link";

const perks = [
  { title: "Register in minutes", desc: "Add your vehicles and seat layouts, ready to sell." },
  { title: "Publish trips, set your prices", desc: "Schedule journeys and price them your way." },
  { title: "Get paid automatically", desc: "Revenue lands on your Mobile Money after every sale — no bank transfer." },
  { title: "One dashboard", desc: "Track bookings, payouts and passenger manifests in real time." },
];

export default function OperatorBand() {
  return (
    <section id="operators" className="relative overflow-hidden bg-[#0A0A0B] py-20 text-white md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: value prop */}
          <div className="space-y-6 lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-secondary-container/30 bg-white/10 px-3.5 py-1.5 font-label-sm text-label-sm text-secondary-container">
              <span className="material-symbols-outlined text-[16px]">business</span>
              For operators
            </span>
            <h2 className="font-headline-lg text-headline-lg tracking-tight text-white">
              Turn your vehicles into a business that runs itself
            </h2>
            <p className="max-w-lg font-body-lg text-body-lg text-white/70">
              Whether you run one Toyota Noah or a fleet of coaches, list your trips, fill your seats
              and get paid automatically.
            </p>

            <ul className="space-y-4 pt-2">
              {perks.map((p) => (
                <li key={p.title} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                    <span className="material-symbols-outlined text-[16px]">check</span>
                  </span>
                  <div>
                    <strong className="block font-title-lg text-[16px] text-white">{p.title}</strong>
                    <span className="font-body-md text-body-md text-white/60">{p.desc}</span>
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3.5 font-title-lg text-[16px] text-on-primary shadow-lg transition-colors hover:bg-primary-container"
              >
                Become an operator
              </Link>
              <Link
                href="/how-it-works"
                className="inline-flex items-center justify-center rounded-full bg-white/10 px-6 py-3.5 font-title-lg text-[16px] text-white transition-colors hover:bg-white/20"
              >
                See how it works
              </Link>
            </div>
          </div>

          {/* Right: sample dashboard preview */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl md:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-secondary-container">
                    <span className="material-symbols-outlined">monitoring</span>
                  </div>
                  <div>
                    <h3 className="font-title-lg text-title-lg text-white">Operator dashboard</h3>
                    <p className="font-body-sm text-body-sm text-white/50">Goma ↔ Kigali · sample</p>
                  </div>
                </div>
                <span className="flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/20 px-3 py-1 font-label-sm text-label-sm text-primary-fixed">
                  <span className="h-2 w-2 rounded-full bg-primary-fixed" />
                  Preview
                </span>
              </div>

              <div className="my-6 grid grid-cols-3 gap-4 text-center">
                <div className="rounded-xl border border-white/5 bg-white/5 p-4">
                  <span className="block font-headline-md text-headline-md font-bold text-white">37/49</span>
                  <span className="font-label-sm text-label-sm text-white/60">seats sold</span>
                </div>
                <div className="rounded-xl border border-white/5 bg-white/5 p-4">
                  <span className="block font-headline-md text-headline-md font-bold text-secondary-container">$876</span>
                  <span className="font-label-sm text-label-sm text-white/60">net today</span>
                </div>
                <div className="rounded-xl border border-white/5 bg-white/5 p-4">
                  <span className="block font-headline-md text-headline-md font-bold text-white">4.7★</span>
                  <span className="font-label-sm text-label-sm text-white/60">rating</span>
                </div>
              </div>

              <svg
                viewBox="0 0 320 90"
                className="w-full"
                role="img"
                aria-label="Bookings trending up over the week"
              >
                <g fill="rgba(255,255,255,0.15)">
                  <rect x="8" y="50" width="34" height="40" rx="5" />
                  <rect x="52" y="40" width="34" height="50" rx="5" />
                  <rect x="96" y="55" width="34" height="35" rx="5" />
                  <rect x="140" y="30" width="34" height="60" rx="5" />
                  <rect x="184" y="36" width="34" height="54" rx="5" />
                  <rect x="228" y="20" width="34" height="70" rx="5" />
                  <rect x="272" y="12" width="34" height="78" rx="5" />
                </g>
                <rect x="272" y="12" width="34" height="78" rx="5" fill="#5fdcb4" />
              </svg>

              <div className="mt-6 flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary-container font-bold text-on-surface">
                    $
                  </span>
                  <div>
                    <div className="font-label-md text-label-md text-white">Payout sent</div>
                    <div className="font-body-sm text-body-sm text-white/60">Booking BK-000182 · to M-Pesa</div>
                  </div>
                </div>
                <span className="font-title-lg text-[16px] font-bold text-primary-fixed">+ $18.00</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}