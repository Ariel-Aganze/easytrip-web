"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "@/features/auth/AuthProvider";
import { useI18n } from "@/i18n/I18nProvider";

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export default function UserMenu() {
  const { user, logout } = useAuth();
  const { t } = useI18n();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close the dropdown when clicking outside of it.
  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  if (!user) return null;

  async function handleLogout() {
    setOpen(false);
    await logout();
    router.push("/");
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex items-center gap-2 rounded-full border border-outline-variant/60 py-1.5 pl-1.5 pr-2.5 transition-colors hover:border-primary"
      >
        <span className="grid h-8 w-8 place-items-center rounded-full bg-primary-fixed font-label-md text-label-md font-bold text-on-primary-fixed">
          {initials(user.full_name)}
        </span>
        <span className="hidden max-w-[8rem] truncate font-label-lg text-label-lg text-on-surface sm:block">
          {user.full_name}
        </span>
        <span className="material-symbols-outlined text-[18px] text-on-surface-variant">expand_more</span>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-60 overflow-hidden rounded-2xl border border-outline-variant/40 bg-surface-container-lowest shadow-lg"
        >
          <div className="border-b border-outline-variant/20 px-4 py-3">
            <p className="truncate font-title-lg text-[15px] text-on-surface">{user.full_name}</p>
            <p className="mt-0.5 font-label-sm text-label-sm text-on-surface-variant">
              {t.roles[user.role]}
            </p>
          </div>
          <Link
            href="/account"
            role="menuitem"
            className="flex w-full items-center gap-2 px-4 py-3 text-left font-label-lg text-label-lg text-on-surface transition-colors hover:bg-surface-container"
          >
            <span className="material-symbols-outlined text-[20px] text-on-surface-variant">manage_accounts</span>
            {t.account.menu}
          </Link>
          <button
            type="button"
            role="menuitem"
            onClick={handleLogout}
            className="flex w-full items-center gap-2 px-4 py-3 text-left font-label-lg text-label-lg text-on-surface transition-colors hover:bg-surface-container"
          >
            <span className="material-symbols-outlined text-[20px] text-on-surface-variant">logout</span>
            {t.nav.logout}
          </button>
        </div>
      )}
    </div>
  );
}