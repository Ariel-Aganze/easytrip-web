import type { Metadata } from "next";
import ArticleShell from "@/features/marketing/components/ArticleShell";

export const metadata: Metadata = { title: "Careers" };

export default function CareersPage() {
  return <ArticleShell section="careers" />;
}