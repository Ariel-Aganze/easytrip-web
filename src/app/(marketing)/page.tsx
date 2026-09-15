export default function Home() {
  return (
    <div className="mx-auto max-w-7xl space-y-8 px-6 py-16 md:px-12">
      <h1 className="font-display-xl text-headline-lg text-primary">Home (placeholder)</h1>
      <p className="max-w-xl font-body-md text-body-md text-on-surface-variant">
        The header and footer now come from the marketing layout — this page only renders its own
        content. We&apos;ll build the real landing sections next.
      </p>
      <button className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 font-label-lg text-label-lg text-on-primary transition-colors hover:bg-primary-container">
        <span className="material-symbols-outlined text-[18px]">directions_bus</span>
        Primary button
      </button>
    </div>
  );
}