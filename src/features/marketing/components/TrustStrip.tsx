const countries = [
  { code: "CD", name: "DR Congo" },
  { code: "RW", name: "Rwanda" },
  { code: "UG", name: "Uganda" },
  { code: "KE", name: "Kenya" },
];

const highlights = [
  { icon: "public", title: "4 countries", desc: "DRC, Rwanda, Uganda & Kenya — and growing." },
  { icon: "hub", title: "Every operator", desc: "Buses, minibuses and taxis in one search." },
  { icon: "smartphone", title: "Mobile Money", desc: "Pay with the network you already use." },
  { icon: "qr_code_2", title: "Instant QR ticket", desc: "Valid at the gate, works offline." },
];

const partners = ["M-Pesa", "Airtel Money", "Orange Money", "MTN MoMo"];

export default function TrustStrip() {
  return (
    <section className="border-b border-outline-variant/20 bg-surface-container-lowest py-12">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {/* heading + country badges */}
        <div className="flex flex-col justify-between gap-6 border-b border-outline-variant/20 pb-10 md:flex-row md:items-center">
          <div>
            <h2 className="font-title-lg text-title-lg text-on-surface">
              One search, every operator across East &amp; Central Africa
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Cross-border intercity travel made simple and transparent.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {countries.map((c) => (
                <span
                    key={c.code}
                    className="inline-flex items-center gap-2 rounded-full border border-outline-variant/40 bg-surface-container px-3 py-1.5 font-label-md text-label-md text-on-surface"
                >
                    <span className="rounded bg-primary/10 px-1.5 py-0.5 text-[11px] font-bold text-primary">
                    {c.code}
                    </span>
                    {c.name}
                </span>
                ))}
          </div>
        </div>

        {/* honest value tiles */}
        <div className="grid grid-cols-2 gap-6 pt-10 lg:grid-cols-4">
          {highlights.map((h) => (
            <div key={h.title} className="flex flex-col">
              <span className="material-symbols-outlined text-[28px] text-primary">{h.icon}</span>
              <span className="mt-2 font-label-lg text-label-lg text-on-surface">{h.title}</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">{h.desc}</span>
            </div>
          ))}
        </div>

        {/* mobile money partners */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-outline-variant/10 pt-8 sm:flex-row">
          <span className="font-label-sm text-label-sm text-on-surface-variant">
            MOBILE MONEY CHECKOUT PARTNERS
          </span>
          <div className="flex flex-wrap items-center gap-6">
            {partners.map((p) => (
              <span key={p} className="font-title-lg text-title-lg font-bold text-on-surface-variant">
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}