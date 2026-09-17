import type { Metadata } from "next";
import ArticleShell from "@/features/marketing/components/ArticleShell";

export const metadata: Metadata = { title: "Help centre" };

export default function HelpPage() {
  return <ArticleShell section="help" />;
}