import Link from "next/link";
import { EVENT } from "@/lib/config";
import { TornEdge } from "@/components/ui/goa-doodles";

export function Footer() {
  return (
    <footer className="relative bg-goa-green-950 px-5 pb-10 pt-14 text-goa-cream sm:px-8">
      <TornEdge className="absolute -top-[1px] left-0 h-4 w-full text-goa-green-950" />
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 text-center">
        <span className="font-display text-xl font-semibold uppercase tracking-wide">
          {EVENT.fullName}
        </span>
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-xs text-goa-cream/70">
          <span>{EVENT.location}</span>
          <span className="text-goa-yellow">•</span>
          <span>{EVENT.dates}</span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 font-mono text-xs font-bold text-goa-yellow">
          {EVENT.hashtags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <Link
          href="/create"
          className="mt-2 text-sm font-semibold text-goa-pink underline-offset-4 hover:underline"
        >
          Frame your builder →
        </Link>
      </div>
    </footer>
  );
}
