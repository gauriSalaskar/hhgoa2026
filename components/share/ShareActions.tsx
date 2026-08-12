"use client";

import { downloadDataUrl } from "@/lib/canvas/exportBuilderCard";
import { buildXIntentUrl } from "@/lib/share/x";

type Props = {
  pngDataUrl: string;
  builderId: string;
  name: string;
  role: string;
  shareError: string | null;
};

export function ShareActions({ pngDataUrl, builderId, name, role, shareError }: Props) {
  const handleDownload = () => {
    downloadDataUrl(pngDataUrl, `HH-Goa-Builder-${builderId}.png`);
  };

  const handleShareToX = () => {
    const url = buildXIntentUrl({ name, role, builderId });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={handleDownload}
          className="inline-flex items-center gap-2 rounded-full border-[3px] border-goa-ink bg-goa-yellow px-6 py-3 font-display text-base font-semibold uppercase tracking-wide text-goa-ink shadow-[4px_4px_0_var(--goa-ink)] transition hover:-translate-y-0.5 active:translate-y-0"
        >
          ↓ Download PNG
        </button>
        <button
          type="button"
          onClick={handleShareToX}
          className="inline-flex items-center gap-2 rounded-full border-[3px] border-goa-ink bg-goa-ink px-6 py-3 font-display text-base font-semibold uppercase tracking-wide text-goa-cream shadow-[4px_4px_0_var(--goa-pink)] transition hover:-translate-y-0.5 active:translate-y-0"
        >
          Share to X
        </button>
      </div>
      {shareError && (
        <p role="alert" className="max-w-sm text-center text-sm font-medium text-goa-pink">
          {shareError}
        </p>
      )}
    </div>
  );
}
