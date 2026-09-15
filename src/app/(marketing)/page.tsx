import Hero from "@/features/marketing/components/Hero";
import TrustStrip from "@/features/marketing/components/TrustStrip";
import HowItWorks from "@/features/marketing/components/HowItWorks";
import Features from "@/features/marketing/components/Features";
import OperatorBand from "@/features/marketing/components/OperatorBand";
import Coverage from "@/features/marketing/components/Coverage";
import GetTheApp from "@/features/marketing/components/GetTheApp";
import FinalCta from "@/features/marketing/components/FinalCta";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <HowItWorks />
      <Features />
      <OperatorBand />
      <Coverage />
      <GetTheApp />
      <FinalCta />
    </>
  );
}