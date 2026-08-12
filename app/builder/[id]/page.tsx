import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBuilderCard } from "@/lib/share/builderStore";
import { isValidBuilderId } from "@/lib/builder/generateBuilderId";
import { EVENT, SITE_URL } from "@/lib/config";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  if (!isValidBuilderId(id)) return { title: `${EVENT.name} — Builder not found` };

  const builder = await getBuilderCard(id);
  if (!builder) return { title: `${EVENT.name} — Builder not found` };

  const title = `${builder.name} — ${EVENT.name} Builder`;
  const description = `${builder.role} · ${builder.builderClass} · ${EVENT.fullName}`;
  const pngUrl = builder.pngUrl.startsWith("http") ? builder.pngUrl : `${SITE_URL}${builder.pngUrl}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/builder/${id}`,
      images: [{ url: pngUrl, width: 1800, height: 2250 }],
      type: "profile",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [pngUrl],
    },
  };
}

export default async function BuilderPage({ params }: Props) {
  const { id } = await params;
  if (!isValidBuilderId(id)) notFound();

  const builder = await getBuilderCard(id);
  if (!builder) notFound();

  return (
    <main className="min-h-screen bg-goa-green-950 px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-md text-center">
        <Link href="/" className="font-display text-lg font-semibold uppercase tracking-wide text-goa-cream">
          HH Goa <span className="text-goa-yellow">2026</span>
        </Link>

        <h1 className="mt-6 font-display text-2xl font-semibold uppercase tracking-wide text-goa-cream sm:text-3xl">
          {builder.name}&rsquo;s builder frame
        </h1>
        <p className="mt-1 font-mono text-sm text-goa-cream/60">
          {builder.role} · {builder.builderClass}
        </p>

        <div className="mx-auto mt-6 max-w-sm">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={builder.pngUrl}
            alt={`HH Goa 2026 builder card for ${builder.name}`}
            className="w-full rounded-3xl border-4 border-goa-ink shadow-2xl"
          />
        </div>

        <Link
          href="/create"
          className="mt-8 inline-flex items-center gap-2 rounded-full border-[3px] border-goa-ink bg-goa-pink px-7 py-3.5 font-display text-base font-semibold uppercase tracking-wide text-goa-white shadow-[4px_4px_0_var(--goa-ink)] transition hover:-translate-y-0.5"
        >
          Create your own builder frame
        </Link>
      </div>
    </main>
  );
}
