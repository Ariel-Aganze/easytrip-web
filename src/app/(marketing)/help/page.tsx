import type { Metadata } from "next";
import ArticleShell from "@/features/marketing/components/ArticleShell";

export const metadata: Metadata = { title: "Help centre" };

export default function HelpPage() {
  return (
    <ArticleShell
      title="Help centre"
      intro="Answers to common questions — and how to reach us if you need more."
    >
      <p>
        New to EASYTRIP? Start with <a href="/how-it-works">How it works</a> to see the full journey
        from search to boarding.
      </p>
      <h2>Common questions</h2>
      <p>
        Payments, seat holds, refunds and boarding are covered in the FAQ on the{" "}
        <a href="/how-it-works">How it works</a> page.
      </p>
      <h2>Still need help?</h2>
      <p>
        Reach our team from the <a href="/contact">contact page</a> — we usually reply within a
        business day.
      </p>
    </ArticleShell>
  );
}