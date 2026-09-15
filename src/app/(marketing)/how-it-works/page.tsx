import type { Metadata } from "next";
import Faq from "@/features/marketing/components/Faq";
import FinalCta from "@/features/marketing/components/FinalCta";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "How EASYTRIP works for travellers and transport operators — from searching a route to boarding with a QR ticket.",
};

const travellerSteps = [
  { title: "Search your route", desc: "Enter where you're leaving from, where you're going, the date and how many of you.", icon: "search" },
  { title: "Compare options", desc: "Sort by price, duration or rating and filter by vehicle type to find the trip that fits.", icon: "tune" },
  { title: "Choose your seat", desc: "See the live seat map and pick your spot — it's held for you while you pay.", icon: "airline_seat_recline_extra" },
  { title: "Pay with Mobile Money", desc: "Confirm on your phone with M-Pesa, Airtel, MTN or Orange Money.", icon: "smartphone" },
  { title: "Get your QR ticket", desc: "Your e-ticket arrives instantly and works offline.", icon: "confirmation_number" },
  { title: "Board", desc: "Show the QR at the gate — one scan and you're checked in.", icon: "qr_code_scanner" },
];

const operatorSteps = [
  { title: "Create your account", desc: "Sign up as a company or an individual operator.", icon: "person_add" },
  { title: "Get verified", desc: "Upload your identification and documents; our team reviews and approves you.", icon: "verified" },
  { title: "Add vehicles & seats", desc: "Register your vehicles and lay out their seat maps in minutes.", icon: "directions_bus" },
  { title: "Publish trips", desc: "Create routes, schedule trips and set your own prices.", icon: "event" },
  { title: "Receive bookings", desc: "Track bookings and passenger manifests from your dashboard.", icon: "list_alt" },
  { title: "Get paid", desc: "Revenue lands on your Mobile Money automatically after every sale.", icon: "payments" },
];

type Step = { title: string; desc: string; icon: string };

function Journey({ eyebrow, title, steps }: { eyebrow: string; title: string; steps: Step[] }) {
  return (
    <div>
      <span className="inline-block rounded-full border border-primary/20 bg-primary-fixed/40 px-3.5 py-1.5 font-label-sm text-label-sm text-on-primary-fixed-variant">
        {eyebrow}
      </span>
      <h2 className="mt-3 font-headline-md text-headline-md tracking-tight text-on-surface">{title}</h2>

      <ol className="mt-8">
        {steps.map((s, i) => (
          <li key={s.title} className="flex gap-5">
            {/* number + connector */}
            <div className="flex flex-col items-center">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-surface-container font-title-lg text-title-lg text-primary">
                {i + 1}
              </span>
              {i < steps.length - 1 && <span className="my-1 w-0.5 flex-1 bg-outline-variant/40" />}
            </div>
            {/* content */}
            <div className="pb-8">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px] text-primary">{s.icon}</span>
                <h3 className="font-title-lg text-title-lg text-on-surface">{s.title}</h3>
              </div>
              <p className="mt-1 max-w-md font-body-md text-body-md text-on-surface-variant">{s.desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function HowItWorksPage() {
  return (
    <>
      {/* header */}
      <section className="border-b border-outline-variant/20 bg-surface py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-6 text-center md:px-12">
          <h1 className="font-display-xl text-headline-lg tracking-tight text-on-surface md:text-display-xl">
            How EASYTRIP works
          </h1>
          <p className="mt-4 font-body-lg text-body-lg text-on-surface-variant">
            One platform for two sides of the journey — travellers getting where they need to go, and
            operators filling their seats.
          </p>
        </div>
      </section>

      {/* two journeys */}
      <section className="bg-surface py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:px-12 lg:grid-cols-2 lg:gap-16">
          <Journey eyebrow="For travellers" title="From search to seat" steps={travellerSteps} />
          <Journey eyebrow="For operators" title="From sign-up to payout" steps={operatorSteps} />
        </div>
      </section>

      <Faq />
      <FinalCta />
    </>
  );
}