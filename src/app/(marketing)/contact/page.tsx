import type { Metadata } from "next";
import ContactForm from "@/features/marketing/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with EASYTRIP — for transport operators ready to list their trips, or travellers with a question.",
};

const channels = [
  { icon: "mail", label: "Email", value: "hello@easytrip.africa" },
  { icon: "location_on", label: "Based in", value: "Goma · Kigali · Nairobi · Kampala" },
  { icon: "schedule", label: "Response time", value: "We usually reply within a business day" },
];

export default function ContactPage() {
  return (
    <section className="bg-surface py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl items-start gap-12 px-6 md:px-12 lg:grid-cols-2 lg:gap-16">
        {/* left: info */}
        <div className="space-y-6">
          <span className="inline-block rounded-full border border-primary/20 bg-primary-fixed/40 px-3.5 py-1.5 font-label-sm text-label-sm text-on-primary-fixed-variant">
            Contact &amp; operator sign-up
          </span>
          <h1 className="font-display-xl text-headline-lg tracking-tight text-on-surface md:text-display-xl">
            Let&apos;s get you moving
          </h1>
          <p className="max-w-lg font-body-lg text-body-lg text-on-surface-variant">
            Whether you&apos;re a transport operator ready to list your trips or a traveller with a
            question, we&apos;d love to hear from you.
          </p>

          <ul className="space-y-4 pt-2">
            {channels.map((c) => (
              <li key={c.label} className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-surface-container text-primary">
                  <span className="material-symbols-outlined text-[20px]">{c.icon}</span>
                </span>
                <div>
                  <div className="font-label-sm text-label-sm text-on-surface-variant">{c.label}</div>
                  <div className="font-title-lg text-[16px] text-on-surface">{c.value}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* right: form */}
        <ContactForm />
      </div>
    </section>
  );
}