import type { Metadata } from "next";
import ArticleShell from "@/features/marketing/components/ArticleShell";

export const metadata: Metadata = { title: "Terms of service" };

export default function TermsPage() {
  return <ArticleShell section="terms" />;
}