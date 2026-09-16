"use client";

import Link from "next/link";
import { siteConfig } from "@/config/site";
import { useI18n } from "@/i18n/I18nProvider";

export default function SiteFooter() {
  const { t } = useI18n();

  const columns = [
    {
      title: t.footer.columns.company,
      links: [
        { label: t.footer.links.about, href: "/about" },
        { label: t.footer.links.contact, href: "/contact" },
        { label: t.footer.links.careers, href: "/careers" },
      ],
    },
    {
      title: t.footer.columns.travellers,
      links: [
        { label: t.footer.links.howItWorks, href: "/how-it-works" },
        { label: t.footer.links.getApp, href: "/#app" },
        { label: t.footer.links.help, href: "/help" },
      ],
    },
    {
      title: t.footer.columns.operatorsLegal,
      links: [
        { label: t.footer.links.becomeOperator, href: "/#operators" },
        { label: t.footer.links.pricing, href: "/pricing" },
        { label: t.footer.links.terms, href: "/terms" },
        { label: t.footer.links.privacy, href: "/privacy" },
      ],
    },
  ];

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
            <p className="max-w-sm font-body-md text-body-md text-outline-variant">{t.footer.tagline}</p>
            <div className="flex flex-wrap items-center gap-2 pt-2">
              {["M-Pesa", "Airtel Money", "Orange", "MTN MoMo"].map((n) => (
                <span key={n} className="rounded-md bg-white/10 px-2 py-1 font-label-sm text-label-sm">
                  {n}
                </span>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title} className="flex flex-col gap-3">
              <span className="font-title-lg text-[16px] font-bold">{col.title}</span>
              {col.links.map((l) => (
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
          <p>{t.footer.rights}</p>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-primary-fixed-dim" />
            <span>Kinshasa · Kigali · Nairobi · Kampala</span>
          </div>
        </div>
      </div>
    </footer>
  );
}