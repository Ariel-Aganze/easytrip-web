import type { Metadata } from "next";
import ArticleShell from "@/features/marketing/components/ArticleShell";

export const metadata: Metadata = { title: "Privacy policy" };

export default function PrivacyPage() {
  return <ArticleShell section="privacy" />;
}