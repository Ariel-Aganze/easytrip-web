// The supporting panel beside the auth forms. Purely presentational, and every
// claim here reflects what the platform actually does — no invented stats.

export interface ShowcaseFeature {
  icon: string;
  title: string;
  desc: string;
}

export default function AuthShowcase({
  eyebrow,
  title,
  subtitle,
  features,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  features: ShowcaseFeature[];
}) {
  return (
    <aside className="hidden flex-col gap-4 lg:flex">
      <div className="rounded-3xl bg-[#0A0A0B] p-8 text-white">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 font-label-sm text-label-sm text-secondary-container">
          <span className="h-2 w-2 rounded-full bg-primary-fixed-dim" />
          {eyebrow}
        </span>
        <h2 className="mt-4 font-headline-md text-headline-md tracking-tight text-white">{title}</h2>
        <p className="mt-2 font-body-md text-body-md text-white/70">{subtitle}</p>
      </div>

      <ul className="space-y-3">
        {features.map((f) => (
          <li
            key={f.title}
            className="flex items-start gap-4 rounded-2xl border border-outline-variant/40 bg-surface-container-lowest p-5"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface-container text-primary">
              <span className="material-symbols-outlined text-[22px]">{f.icon}</span>
            </span>
            <div>
              <h3 className="font-title-lg text-[16px] text-on-surface">{f.title}</h3>
              <p className="mt-0.5 font-body-sm text-body-sm text-on-surface-variant">{f.desc}</p>
            </div>
          </li>
        ))}
      </ul>
    </aside>
  );
}