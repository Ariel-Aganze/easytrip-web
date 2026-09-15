export default function Home() {
  return (
    <main className="min-h-screen p-10 space-y-8">
      <div className="space-y-2">
        <h1 className="font-display-xl text-headline-lg text-primary">
          EASYTRIP design system
        </h1>
        <p className="font-body-md text-body-md text-on-surface-variant">
          If this is teal on off-white in Space Grotesk (heading) and Inter
          (body), the tokens and fonts are wired correctly.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="h-16 w-16 rounded-lg bg-primary" title="primary" />
        <div className="h-16 w-16 rounded-lg bg-secondary-container" title="secondary-container" />
        <div className="h-16 w-16 rounded-lg bg-tertiary" title="tertiary" />
        <div className="h-16 w-16 rounded-lg bg-surface-container border border-outline-variant" title="surface-container" />
        <div className="h-16 w-16 rounded-lg bg-inverse-surface" title="inverse-surface" />
      </div>

      <div className="flex items-center gap-4">
        <button className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-colors">
          <span className="material-symbols-outlined text-[18px]">directions_bus</span>
          Primary button
        </button>
        <span className="material-symbols-outlined text-primary text-[28px]">confirmation_number</span>
        <span className="material-symbols-outlined text-secondary text-[28px]">payments</span>
      </div>
    </main>
  );
}