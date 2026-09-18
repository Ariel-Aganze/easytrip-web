"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { siteConfig } from "@/config/site";
import { useI18n } from "@/i18n/I18nProvider";
import type { Locale } from "@/i18n/dictionaries";
import { useAuth } from "@/features/auth/AuthProvider";
import UserMenu from "@/components/layout/UserMenu";

export default function SiteHeader() {
  const pathname = usePathname();
  const { locale, setLocale, t } = useI18n();
  const { status } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-outline-variant/30 bg-surface/90 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-12">
        {/* Brand */}
        <Link href="/" className="group flex items-center gap-2" aria-label="EASYTRIP home">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-on-primary shadow-sm transition-transform group-hover:scale-105">
            <span className="material-symbols-outlined text-title-lg">directions_bus</span>
          </span>
          <span className="flex items-center">
            <span className="font-headline-md text-headline-md font-bold tracking-tight text-primary">
              {siteConfig.name}
            </span>
            <span className="ml-1 h-2 w-2 rounded-full bg-secondary-container" />
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {siteConfig.nav.map((item) => {
            const active = item.href !== "/#operators" && pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`font-label-lg text-label-lg transition-colors ${
                  active ? "text-primary" : "text-on-surface-variant hover:text-primary"
                }`}
              >
                {t.nav[item.key]}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <div className="hidden items-center overflow-hidden rounded-full border border-outline-variant/60 sm:flex">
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

          {/* Auth-aware: account menu when signed in, otherwise log in / sign up.
              During the initial session check we render a spacer to avoid a flash. */}
          {status === "authenticated" ? (
            <UserMenu />
          ) : status === "anonymous" ? (
            <>
              <Link
                href="/login"
                className="hidden px-3 py-2 font-label-lg text-label-lg text-on-surface transition-colors hover:text-primary sm:inline-flex"
              >
                {t.nav.login}
              </Link>
              <Link
                href="/signup"
                className="inline-flex items-center rounded-full bg-primary px-6 py-2.5 font-label-lg text-label-lg text-on-primary shadow-sm transition-colors hover:bg-primary-container"
              >
                {t.nav.signup}
              </Link>
            </>
          ) : (
            <div className="h-10 w-10 sm:w-24" aria-hidden />
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="grid h-10 w-10 place-items-center rounded-full border border-outline-variant/60 text-on-surface md:hidden"
          >
            <span className="material-symbols-outlined">{menuOpen ? "close" : "menu"}</span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="space-y-1 border-t border-outline-variant/30 bg-surface px-6 py-4 md:hidden">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block py-2 font-label-lg text-label-lg text-on-surface-variant hover:text-primary"
            >
              {t.nav[item.key]}
            </Link>
          ))}
          {status === "anonymous" && (
            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="block py-2 font-label-lg text-label-lg text-on-surface"
            >
              {t.nav.login}
            </Link>
          )}
          <div className="flex items-center gap-2 pt-2">
            {(["en", "fr"] as Locale[]).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLocale(l)}
                aria-pressed={locale === l}
                className={`rounded-full px-3 py-1.5 font-label-sm text-label-sm uppercase ${
                  locale === l ? "bg-primary text-on-primary" : "bg-surface-container-low text-on-surface-variant"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}