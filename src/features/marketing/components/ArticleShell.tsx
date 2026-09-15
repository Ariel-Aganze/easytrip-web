export default function ArticleShell({
  title,
  intro,
  children,
}: {
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <section className="border-b border-outline-variant/20 bg-surface py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-6 md:px-12">
          <h1 className="font-display-xl text-headline-lg tracking-tight text-on-surface md:text-display-xl">
            {title}
          </h1>
          {intro && (
            <p className="mt-4 font-body-lg text-body-lg text-on-surface-variant">{intro}</p>
          )}
        </div>
      </section>

      <section className="bg-surface py-12 md:py-16">
        <div className="mx-auto max-w-3xl space-y-4 px-6 font-body-md text-body-md text-on-surface-variant md:px-12 [&_a]:text-primary [&_a]:underline [&_h2]:mb-2 [&_h2]:mt-8 [&_h2]:font-headline-md [&_h2]:text-headline-md [&_h2]:text-on-surface">
          {children}
        </div>
      </section>
    </>
  );
}