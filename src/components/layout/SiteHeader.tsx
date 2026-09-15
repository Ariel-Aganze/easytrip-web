"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { siteConfig } from "@/config/site";

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [lang, setLang] = useState<"EN" | "FR">("EN");

  return (
    <header className="sticky top-0 z-50 w-full bg-surface/90 backdrop-blur-md border-b border-outline-variant/30 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-20">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2 group" aria-label="EASYTRIP home">
          <span className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-on-primary shadow-sm transition-transform group-hover:scale-105">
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
        <nav className="hidden md:flex items-center gap-8">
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
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center overflow-hidden rounded-full border border-outline-variant/60">
            {(["EN", "FR"] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`px-2.5 py-1.5 font-label-sm text-label-sm transition-colors ${
                  lang === l ? "bg-primary text-on-primary" : "text-on-surface-variant hover:text-primary"
                }`}
              >
                {l}
              </button>
            ))}
          </div>

          <Link
            href="/login"
            className="hidden sm:inline-flex px-3 py-2 font-label-lg text-label-lg text-on-surface transition-colors hover:text-primary"
          >
            Log in
          </Link>
          <Link
            href="/signup"
            className="inline-flex items-center rounded-full bg-primary px-6 py-2.5 font-label-lg text-label-lg text-on-primary shadow-sm transition-colors hover:bg-primary-container"
          >
            Sign up
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="md:hidden grid h-10 w-10 place-items-center rounded-full border border-outline-variant/60 text-on-surface"
          >
            <span className="material-symbols-outlined">{menuOpen ? "close" : "menu"}</span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-outline-variant/30 bg-surface px-6 py-4 space-y-1">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block py-2 font-label-lg text-label-lg text-on-surface-variant hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/login"
            onClick={() => setMenuOpen(false)}
            className="block py-2 font-label-lg text-label-lg text-on-surface"
          >
            Log in
          </Link>
        </div>
      )}
    </header>
  );
}