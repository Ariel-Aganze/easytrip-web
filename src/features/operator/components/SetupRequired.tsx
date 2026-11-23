import Link from "next/link";
import { btnPrimary } from "@/components/ui/styles";

/** Shown on operator pages until the operator profile exists (API answers 404). */
export default function SetupRequired({ title, text, cta }: { title: string; text: string; cta: string }) {
  return (
    <div className="mt-6 flex flex-col items-center rounded-3xl border border-dashed border-outline-variant/50 bg-surface px-6 py-16 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-surface-container text-primary">
        <span className="material-symbols-outlined text-[28px]">store</span>
      </span>
      <h2 className="mt-5 font-title-lg text-title-lg text-on-surface">{title}</h2>
      <p className="mt-1 max-w-sm font-body-md text-body-md text-on-surface-variant">{text}</p>
      <Link href="/operator/settings" className={`mt-6 ${btnPrimary}`}>
        {cta}
      </Link>
    </div>
  );
}
