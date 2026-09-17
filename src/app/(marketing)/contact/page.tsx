import type { Metadata } from "next";
import ContactContent from "@/features/marketing/components/ContactContent";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with EASYTRIP — for transport operators ready to list their trips, or travellers with a question.",
};

export default function ContactPage() {
  return <ContactContent />;
}