"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import type { Locale } from "@/i18n/dictionaries";
import UserMenu from "@/components/layout/UserMenu";

const AGENT_NAV = [
  { key: "checkIn", href: "/agent/check-in", icon: "qr_code_scanner" },
  { key: "trips", href: "/agent/trips", icon: "departure_board" },
  { key: "operators", href: "/agent/operators", icon: "store" },
] as const;

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const { t } = useI18n();

  return (
    <nav className="flex flex-col gap-1">
      {AGENT_NAV.map((item) => {
        const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.key}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 font-label-lg text-label-lg transition-colors ${
              active
                ? "bg-primary-fixed/50 text-on-primary-fixed-variant"
                : "text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
            }`}
          >
            <span className="material-symbols-outlined text-[22px]">{item.icon}</span>
            {t.agent.nav[item.key]}
          </Link>
        );
      })}
    </nav>
  );
}

function Brand() {
  const { t } = useI18n();
  return (
    <Link href="/agent/check-in" className="flex items-center gap-2.5">
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-on-primary">
        <span className="material-symbols-outlined text-[20px]">badge</span>
      </span>
      <span className="flex flex-col leading-tight">
        <span className="font-display-xl text-[16px] font-bold tracking-tight text-on-surface">EASYTRIP</span>
        <span className="font-label-sm text-label-sm text-on-surface-variant">{t.agent.brand}</span>
      </span>
    </Link>
  );
}

function LocaleToggle() {
  const { locale, setLocale } = useI18n();
  return (
    <div className="flex items-center overflow-hidden rounded-full border border-outline-variant/60">
      {(["en", "fr"] as Locale[]).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLocale(l)}
          aria-pressed={locale === l}
          className={`px-2.5 py-1.5 font-label-sm text-label-sm uppercase transition-colors ${
            locale === l ? "bg-primary text-on-primary" : "text-on-surface-variant hover:text-primary"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

export default function AgentShell({ children }: { children: React.ReactNode }) {
  const { t } = useI18n();
  const pathname = usePathname();
  // The drawer remembers the route it was opened on, so navigating closes it
  // without an effect (no extra render).
  const [drawerPath, setDrawerPath] = useState<string | null>(null);
  const drawerOpen = drawerPath === pathname;
  const setDrawerOpen = (open: boolean) => setDrawerPath(open ? pathname : null);

  return (
    <div className="min-h-screen bg-surface-container-low">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-outline-variant/30 bg-surface px-4 py-6 lg:flex">
        <div className="px-2">
          <Brand />
        </div>
        <div className="mt-8 flex-1">
          <NavList />
        </div>
      </aside>

      {/* Mobile drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label={t.agent.closeMenu}
            onClick={() => setDrawerOpen(false)}
            className="absolute inset-0 bg-inverse-surface/40"
          />
          <div className="absolute inset-y-0 left-0 flex w-72 max-w-[85%] flex-col border-r border-outline-variant/30 bg-surface px-4 py-6 shadow-xl">
            <div className="flex items-center justify-between px-2">
              <Brand />
              <button
                type="button"
                aria-label={t.agent.closeMenu}
                onClick={() => setDrawerOpen(false)}
                className="grid h-9 w-9 place-items-center rounded-full text-on-surface-variant hover:bg-surface-container"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="mt-8 flex-1">
              <NavList onNavigate={() => setDrawerOpen(false)} />
            </div>
            <div className="border-t border-outline-variant/20 pt-4">
              <LocaleToggle />
            </div>
          </div>
        </div>
      )}

      {/* Main column */}
      <div className="flex min-h-screen flex-col lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-outline-variant/30 bg-surface/90 px-4 backdrop-blur-md md:px-6">
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={t.agent.openMenu}
              onClick={() => setDrawerOpen(true)}
              className="grid h-10 w-10 place-items-center rounded-full border border-outline-variant/60 text-on-surface lg:hidden"
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
            <span className="lg:hidden">
              <Brand />
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:block">
              <LocaleToggle />
            </span>
            <UserMenu />
          </div>
        </header>

        <main className="flex-1 px-4 py-6 md:px-6 lg:px-8 lg:py-8">{children}</main>
      </div>
    </div>
  );
}