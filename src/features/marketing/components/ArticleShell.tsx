"use client";

import Link from "next/link";
import { Fragment } from "react";
import { useI18n } from "@/i18n/I18nProvider";

// The five simple prose pages share this shell. Each one names a dictionary
// section; the words (and their links/bold runs) all come from `t`.
type ArticleKey = "about" | "careers" | "help" | "terms" | "privacy";

export default function ArticleShell({ section }: { section: ArticleKey }) {
  const { t } = useI18n();
  const a = t[section];

  return (
    <>
      <section className="border-b border-outline-variant/20 bg-surface py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-6 md:px-12">
          <h1 className="font-display-xl text-headline-lg tracking-tight text-on-surface md:text-display-xl">
            {a.title}
          </h1>
          {a.intro && (
            <p className="mt-4 font-body-lg text-body-lg text-on-surface-variant">{a.intro}</p>
          )}
        </div>
      </section>

      <section className="bg-surface py-12 md:py-16">
        <div className="mx-auto max-w-3xl space-y-4 px-6 font-body-md text-body-md text-on-surface-variant md:px-12">
          {a.body.map((node, i) =>
            "h" in node ? (
              <h2
                key={i}
                className="mb-2 mt-8 font-headline-md text-headline-md text-on-surface"
              >
                {node.h}
              </h2>
            ) : (
              <p key={i}>
                {node.p.map((run, j) => {
                  if (typeof run === "string") return <Fragment key={j}>{run}</Fragment>;
                  if ("href" in run)
                    return (
                      <Link key={j} href={run.href} className="text-primary underline">
                        {run.label}
                      </Link>
                    );
                  return <strong key={j}>{run.b}</strong>;
                })}
              </p>
            )
          )}
        </div>
      </section>
    </>
  );
}