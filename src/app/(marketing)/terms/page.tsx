import type { Metadata } from "next";
import ArticleShell from "@/features/marketing/components/ArticleShell";

export const metadata: Metadata = { title: "Terms of service" };

export default function TermsPage() {
  return (
    <ArticleShell title="Terms of service" intro="Placeholder — pending legal review before launch.">
      <p>
        <strong>Note:</strong> this is placeholder text and not the final terms. The binding Terms of
        Service will be published here before EASYTRIP goes live.
      </p>
      <h2>Using EASYTRIP</h2>
      <p>
        EASYTRIP is a platform that connects travellers with independent transport operators. Trips
        are operated by those operators; EASYTRIP facilitates search, booking, payment and ticketing.
      </p>
      <h2>Payments &amp; refunds</h2>
      <p>
        Payments are processed via Mobile Money. Refunds follow each operator&apos;s cancellation
        policy, shown before you confirm a booking.
      </p>
      <h2>Contact</h2>
      <p>
        Questions about these terms? <a href="/contact">Contact us</a>.
      </p>
    </ArticleShell>
  );
}