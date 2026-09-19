"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { useAuth } from "@/features/auth/AuthProvider";

interface NavItem {
  href: string;
  label: string;
  icon: string;
}

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const { t } = useI18n();
  const { logout } = useAuth();
  const pathname = usePathname();
  const a = t.admin;

  const [drawerOpen, setDrawerOpen] = useState(false);

    const nav: NavItem[] = [
    { href: "/admin/dashboard", label: a.nav.overview, icon: "dashboard" },
    { href: "/admin/operators", label: a.nav.operators, icon: "store" },
    { href: "/admin/finance", label: a.nav.finance, icon: "account_balance" },
    { href: "/admin/config", label: a.nav.config, icon: "settings" },
  ];

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  const navList = (
    <nav className="flex flex-col gap-1">
      {nav.map((item) => {
        const active = isActive(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setDrawerOpen(false)}
            aria-current={active ? "page" : undefined}
            className={`flex items-center gap-3 rounded-full px-4 py-2.5 font-label-lg text-label-lg transition-colors ${
              active
                ? "bg-primary-fixed/60 text-on-primary-fixed-variant"
                : "text-on-surface-variant hover:bg-surface-container"
            }`}
          >
            <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
            {item.label}
          </Link>
        );
      })}
    </nav>
  );

  const brand = (
    <Link href="/admin/dashboard" onClick={() => setDrawerOpen(false)} className="flex items-center gap-2">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-on-primary">
        <span className="material-symbols-outlined text-[20px]">shield_person</span>
      </span>
      <span className="font-title-lg text-[17px] tracking-tight text-on-surface">{a.brand}</span>
    </Link>
  );

  const logoutButton = (
    <button
      type="button"
      onClick={() => logout()}
      className="flex items-center gap-3 rounded-full px-4 py-2.5 font-label-lg text-label-lg text-on-surface-variant transition-colors hover:bg-surface-container"
    >
      <span className="material-symbols-outlined text-[20px]">logout</span>
      {a.nav.logout}
    </button>
  );

  return (
    <div className="min-h-screen bg-surface-container-low">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col border-r border-outline-variant/40 bg-surface px-4 py-6 lg:flex">
        <div className="px-2">{brand}</div>
        <div className="mt-8 flex-1">{navList}</div>
        <div className="border-t border-outline-variant/40 pt-3">{logoutButton}</div>
      </aside>

      {/* Mobile top bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-outline-variant/40 bg-surface px-4 py-3 lg:hidden">
        {brand}
        <button
          type="button"
          aria-label={a.openMenu}
          onClick={() => setDrawerOpen(true)}
          className="grid h-10 w-10 place-items-center rounded-full text-on-surface-variant hover:bg-surface-container"
        >
          <span className="material-symbols-outlined">menu</span>
        </button>
      </header>

      {/* Mobile drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            aria-label={a.closeMenu}
            onClick={() => setDrawerOpen(false)}
            className="absolute inset-0 bg-inverse-surface/40"
          />
          <div className="absolute inset-y-0 left-0 flex w-72 max-w-[85%] flex-col bg-surface px-4 py-6 shadow-xl">
            <div className="flex items-center justify-between px-2">
              {brand}
              <button
                type="button"
                aria-label={a.closeMenu}
                onClick={() => setDrawerOpen(false)}
                className="grid h-9 w-9 place-items-center rounded-full text-on-surface-variant hover:bg-surface-container"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="mt-8 flex-1">{navList}</div>
            <div className="border-t border-outline-variant/40 pt-3">{logoutButton}</div>
          </div>
        </div>
      )}

      {/* Content */}
      <main className="px-4 py-6 md:px-8 md:py-10 lg:ml-64">{children}</main>
    </div>
  );
}