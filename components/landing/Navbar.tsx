import Link from "next/link";
import { EVENT } from "@/lib/config";

export function Navbar() {
  return (
    <header className="relative z-20 flex items-center justify-between px-5 py-5 sm:px-8 sm:py-6">
      <Link href="/" className="flex items-center gap-2">
        <span className="font-display text-lg font-semibold uppercase tracking-wide text-goa-cream sm:text-xl">
          HH Goa
        </span>
        <span className="rounded-full border-2 border-goa-cream/70 px-2 py-0.5 font-mono text-[11px] font-bold text-goa-yellow">
          2026
        </span>
      </Link>
      <div className="hidden items-center gap-2 font-mono text-xs text-goa-cream/80 sm:flex">
        <span>{EVENT.location}</span>
        <span className="text-goa-yellow">•</span>
        <span>{EVENT.dates}</span>
      </div>
    </header>
  );
}
