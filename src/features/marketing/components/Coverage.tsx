const countries = [
  { code: "CD", name: "DR Congo" },
  { code: "RW", name: "Rwanda" },
  { code: "UG", name: "Uganda" },
  { code: "KE", name: "Kenya" },
];

export default function Coverage() {
  return (
    <section className="bg-surface py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl space-y-3">
          <span className="inline-block rounded-full border border-primary/20 bg-primary-fixed/40 px-3.5 py-1.5 font-label-sm text-label-sm text-on-primary-fixed-variant">
            Coverage
          </span>
          <h2 className="font-headline-lg text-headline-lg tracking-tight text-on-surface">
            A growing network across the region
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Starting in Central &amp; East Africa and expanding, city by city.
          </p>
        </div>

        <div className="mt-10 rounded-3xl border border-outline-variant/40 bg-surface-container-lowest p-6 shadow-sm sm:p-10">
          <svg
            viewBox="0 0 900 380"
            className="h-auto w-full"
            role="img"
            aria-label="Route network connecting Kinshasa, Bukavu, Goma, Kigali, Kampala and Nairobi"
          >
            <g fill="none" stroke="#006950" strokeWidth="3" strokeLinecap="round" strokeDasharray="6 8">
              <path d="M120 250 C 260 220, 300 180, 430 200" />
              <path d="M430 200 C 500 190, 540 170, 600 160" />
              <path d="M600 160 C 680 150, 720 150, 790 120" />
              <path d="M600 160 C 640 210, 700 240, 760 250" />
            </g>
            <g fontFamily="var(--font-space-grotesk)" fontWeight="600" fontSize="15" fill="#1c1b1c">
              <g>
                <circle cx="120" cy="250" r="8" fill="#1c1b1c" />
                <text x="120" y="278" textAnchor="middle">Kinshasa</text>
              </g>
              <g>
                <circle cx="430" cy="200" r="8" fill="#ffae1a" />
                <text x="430" y="228" textAnchor="middle">Bukavu</text>
              </g>
              <g>
                <circle cx="600" cy="160" r="10" fill="#006950" />
                <text x="600" y="140" textAnchor="middle">Goma</text>
              </g>
              <g>
                <circle cx="790" cy="120" r="8" fill="#1c1b1c" />
                <text x="790" y="108" textAnchor="middle">Kampala</text>
              </g>
              <g>
                <circle cx="760" cy="250" r="8" fill="#1c1b1c" />
                <text x="760" y="278" textAnchor="middle">Nairobi</text>
              </g>
              <g>
                <circle cx="655" cy="205" r="8" fill="#1c1b1c" />
                <text x="655" y="233" textAnchor="middle">Kigali</text>
              </g>
            </g>
          </svg>

          <div className="mt-6 flex flex-wrap gap-2">
            {countries.map((c) => (
                <span
                    key={c.code}
                    className="inline-flex items-center gap-2 rounded-full border border-outline-variant/40 px-3 py-1 font-label-md text-label-md text-on-surface"
                >
                    <span className="rounded bg-primary/10 px-1.5 py-0.5 text-[11px] font-bold text-primary">
                    {c.code}
                    </span>
                    {c.name}
                </span>
                ))}
          </div>
        </div>
      </div>
    </section>
  );
}