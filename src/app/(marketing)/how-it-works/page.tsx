import type { Metadata } from "next";
import HowItWorksContent from "@/features/marketing/components/HowItWorksContent";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "How EASYTRIP works for travellers and transport operators — from searching a route to boarding with a QR ticket.",
};

export default function HowItWorksPage() {
  return <HowItWorksContent />;
}