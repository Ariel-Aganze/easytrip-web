import type { Metadata } from "next";
import ArticleShell from "@/features/marketing/components/ArticleShell";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <ArticleShell
      title="About EASYTRIP"
      intro="We're building the digital infrastructure for regional mobility in Central and East Africa."
    >
      <p>
        EASYTRIP connects travellers and transport operators on one platform — so a traveller can
        search, compare, book and pay for a trip without contacting each company, and an operator can
        fill seats and get paid automatically.
      </p>
      <h2>Our mission</h2>
      <p>
        Make intercity and cross-border travel across the DRC, Rwanda, Uganda and Kenya simple,
        transparent and trustworthy — starting with scheduled bus, minibus and taxi trips, and growing
        into a full mobility marketplace.
      </p>
      <h2>Get in touch</h2>
      <p>
        Questions or partnership ideas? <a href="/contact">Contact us</a>.
      </p>
    </ArticleShell>
  );
}