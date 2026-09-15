import type { Metadata } from "next";
import ArticleShell from "@/features/marketing/components/ArticleShell";

export const metadata: Metadata = { title: "Privacy policy" };

export default function PrivacyPage() {
  return (
    <ArticleShell title="Privacy policy" intro="Placeholder — pending legal review before launch.">
      <p>
        <strong>Note:</strong> this is placeholder text and not the final policy. The binding Privacy
        Policy will be published here before EASYTRIP goes live.
      </p>
      <h2>What we collect</h2>
      <p>
        To book a trip we collect the details needed to create your account and ticket — such as your
        name and phone number — and process your payment through a Mobile Money provider.
      </p>
      <h2>How we use it</h2>
      <p>
        Your information is used to provide the service: booking trips, issuing tickets, sending trip
        notifications, and supporting refunds.
      </p>
      <h2>Contact</h2>
      <p>
        Questions about your data? <a href="/contact">Contact us</a>.
      </p>
    </ArticleShell>
  );
}