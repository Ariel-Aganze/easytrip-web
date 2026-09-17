import type { Metadata } from "next";
import ArticleShell from "@/features/marketing/components/ArticleShell";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return <ArticleShell section="about" />;
}