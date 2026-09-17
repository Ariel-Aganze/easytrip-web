import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Account" };

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-surface-container-low">
      <header className="px-6 py-6 md:px-12">
        <Link href="/" className="inline-flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-on-primary">
            <span className="material-symbols-outlined text-[20px]">directions_bus</span>
          </span>
          <span className="font-display-xl text-title-lg font-bold tracking-tight text-on-surface">
            EASYTRIP
          </span>
        </Link>
      </header>

      <main className="flex flex-1 items-center justify-center px-6 py-8 md:py-12">
        <div className="w-full max-w-5xl">{children}</div>
      </main>
    </div>
  );
}