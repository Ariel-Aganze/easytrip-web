const steps = [
  {
    n: "01",
    title: "Search",
    desc: "Pick your origin, destination and date across DRC, Rwanda, Uganda and Kenya.",
    icon: "search",
    tag: "Multi-city lookup",
  },
  {
    n: "02",
    title: "Compare & pick a seat",
    desc: "Sort by price, duration or rating, see live seat availability, and choose your seat.",
    icon: "tune",
    tag: "Live seat map",
  },
  {
    n: "03",
    title: "Pay with Mobile Money",
    desc: "Check out with M-Pesa, Airtel, MTN or Orange Money. Your seat is held while you pay.",
    icon: "lock",
    tag: "Seat held while you pay",
  },
  {
    n: "04",
    title: "Board with a QR ticket",
    desc: "Get your e-ticket instantly. Show the QR at the gate — one scan and you're checked in.",
    icon: "qr_code_scanner",
    tag: "Offline gate access",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative bg-surface py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto mb-16 max-w-2xl space-y-3 text-center">
          <span className="inline-block rounded-full border border-secondary-container/30 bg-secondary-fixed px-3.5 py-1.5 font-label-sm text-label-sm text-on-secondary-fixed">
            Simple &amp; instant
          </span>
          <h2 className="font-headline-lg text-headline-lg tracking-tight text-on-surface">
            How it works
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            From search to seat in four straightforward steps.
          </p>
        </div>

        <ol className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <li
              key={s.n}
              className="flex flex-col justify-between rounded-2xl border border-outline-variant/40 bg-surface-container-lowest p-8 shadow-sm transition-all duration-200 hover:-translate-y-1"
            >
              <div>
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-surface-container font-title-lg text-title-lg text-primary">
                  {s.n}
                </div>
                <h3 className="mb-3 font-title-lg text-title-lg text-on-surface">{s.title}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">{s.desc}</p>
              </div>
              <div className="mt-6 flex items-center gap-2 border-t border-outline-variant/20 pt-4 font-label-sm text-label-sm text-primary">
                <span className="material-symbols-outlined text-[18px]">{s.icon}</span>
                <span>{s.tag}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}