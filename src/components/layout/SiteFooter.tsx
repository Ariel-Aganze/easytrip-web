import Link from "next/link";
import { siteConfig } from "@/config/site";

const footerNav: Record<string, { label: string; href: string }[]> = {
  Company: [
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Careers", href: "/careers" },
  ],
  Travellers: [
    { label: "How it works", href: "/how-it-works" },
    { label: "Get the app", href: "/#app" },
    { label: "Help centre", href: "/help" },
  ],
  "Operators & Legal": [
    { label: "Become an operator", href: "/#operators" },
    { label: "Pricing", href: "/pricing" },
    { label: "Terms of service", href: "/terms" },
    { label: "Privacy policy", href: "/privacy" },
  ],
};

export default function SiteFooter() {
  return (
    <footer className="w-full bg-inverse-surface pt-16 pb-12 text-inverse-on-surface">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="space-y-4 lg:col-span-2">
            <div className="flex items-center gap-2">
              <span className="font-headline-lg text-headline-lg font-bold tracking-tight">
                {siteConfig.name}
              </span>
              <span className="h-2.5 w-2.5 rounded-full bg-secondary-container" />
            </div>
            <p className="max-w-sm font-body-md text-body-md text-outline-variant">
              The regional platform to search, book and pay for transport across Central &amp; East
              Africa — pay by Mobile Money, board with a QR ticket.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-2">
              {["M-Pesa", "Airtel Money", "Orange", "MTN MoMo"].map((n) => (
                <span key={n} className="rounded-md bg-white/10 px-2 py-1 font-label-sm text-label-sm">
                  {n}
                </span>
              ))}
            </div>
          </div>

          {Object.entries(footerNav).map(([title, links]) => (
            <div key={title} className="flex flex-col gap-3">
              <span className="font-title-lg text-[16px] font-bold">{title}</span>
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="text-outline-variant transition-colors hover:text-inverse-on-surface"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-4 font-body-sm text-body-sm text-outline-variant sm:flex-row">
          <p>© 2026 EASYTRIP. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-primary-fixed-dim" />
            <span>Kinshasa · Kigali · Nairobi · Kampala</span>
          </div>
        </div>
      </div>
    </footer>
  );
}