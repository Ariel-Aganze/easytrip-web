import type { Metadata } from "next";
import ArticleShell from "@/features/marketing/components/ArticleShell";

export const metadata: Metadata = { title: "Careers" };

export default function CareersPage() {
  return (
    <ArticleShell
      title="Careers"
      intro="Help us connect a region. We're a small team building for millions of travellers."
    >
      <p>
        We don&apos;t have open roles listed yet, but we&apos;re always glad to meet people who care
        about mobility, payments and great products in Africa.
      </p>
      <p>
        Introduce yourself at <a href="/contact">our contact page</a> — tell us what you&apos;d love to
        work on.
      </p>
    </ArticleShell>
  );
}