const features = [
  {
    icon: "hub",
    title: "Every operator, one place",
    desc: "Compare all companies on a route side by side — no more calling around.",
  },
  {
    icon: "airline_seat_recline_extra",
    title: "Live seat selection",
    desc: "See which seats are free and hold yours the moment you choose it.",
  },
  {
    icon: "qr_code_2",
    title: "Instant offline QR ticket",
    desc: "Your ticket arrives the second payment clears, and scans at the gate without data.",
  },
  {
    icon: "verified_user",
    title: "Secure Mobile Money",
    desc: "Pay with the network in your pocket, with automatic refunds on cancellations.",
  },
  {
    icon: "star",
    title: "Ratings you can trust",
    desc: "Only travellers who actually rode can rate punctuality, comfort and service.",
  },
  {
    icon: "swap_horiz",
    title: "Cross-border ready",
    desc: "Goma to Kigali, Nairobi to Kampala — one account works across the region.",
  },
];

export default function Features() {
  return (
    <section className="border-y border-outline-variant/20 bg-surface-container-lowest py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-16 max-w-2xl space-y-3">
          <span className="inline-block rounded-full border border-primary/20 bg-primary-fixed/40 px-3.5 py-1.5 font-label-sm text-label-sm text-on-primary-fixed-variant">
            Why EASYTRIP
          </span>
          <h2 className="font-headline-lg text-headline-lg tracking-tight text-on-surface">
            A search engine for getting there
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Predictable, transparent regional travel — without the terminal chaos.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-outline-variant/40 bg-surface p-8 transition-colors hover:border-primary"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-surface-container text-primary">
                <span className="material-symbols-outlined text-[24px]">{f.icon}</span>
              </div>
              <h3 className="mb-2 font-title-lg text-title-lg text-on-surface">{f.title}</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}