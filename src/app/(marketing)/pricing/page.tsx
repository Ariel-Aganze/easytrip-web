import type { Metadata } from "next";
import PricingContent from "@/features/marketing/components/PricingContent";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "EASYTRIP pricing for operators — no listing or subscription fees, just one clear commission when you sell a seat, paid out automatically to Mobile Money.",
};

export default function PricingPage() {
  return <PricingContent />;
}