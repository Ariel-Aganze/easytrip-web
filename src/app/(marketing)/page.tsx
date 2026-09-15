import Hero from "@/features/marketing/components/Hero";
import TrustStrip from "@/features/marketing/components/TrustStrip";
import HowItWorks from "@/features/marketing/components/HowItWorks";
import Features from "@/features/marketing/components/Features";
import OperatorBand from "@/features/marketing/components/OperatorBand";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <HowItWorks />
      <Features />
      <OperatorBand />
    </>
  );
}