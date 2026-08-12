"use client";

import { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { UploadDropzone } from "@/components/upload/UploadDropzone";
import { PhotoEditor } from "@/components/photo-editor/PhotoEditor";
import { BuilderForm, type BuilderFormValues } from "@/components/builder-form/BuilderForm";
import { CardCanvas } from "@/components/builder-preview/CardCanvas";
import { GenerationOverlay } from "@/components/builder-card/GenerationOverlay";
import { ShareActions } from "@/components/share/ShareActions";
import type { PhotoTransform, BuilderCardData } from "@/lib/canvas/renderBuilderCard";
import { exportBuilderCardPng, CanvasExportError } from "@/lib/canvas/exportBuilderCard";
import { generateBuilderId } from "@/lib/builder/generateBuilderId";
import { generateQRDataUrl, loadImage } from "@/lib/qr/generateQR";
import { buildBuilderShareUrl } from "@/lib/share/x";
import { EVENT } from "@/lib/config";

type Step = "upload" | "edit" | "generating" | "result";

const emptyForm: BuilderFormValues = {
  name: "",
  role: "",
  builderClass: "",
  currentlyShipping: "",
  buildSignal: [],
};

export default function CreatePage() {
  const [step, setStep] = useState<Step>("upload");

  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [photoImg, setPhotoImg] = useState<HTMLImageElement | null>(null);
  const [photoTransform, setPhotoTransform] = useState<PhotoTransform>({ scale: 1, offsetX: 0, offsetY: 0 });

  const [form, setForm] = useState<BuilderFormValues>(emptyForm);

  const [builderId, setBuilderId] = useState<string | null>(null);
  const [qrImg, setQrImg] = useState<HTMLImageElement | null>(null);

  const [finalPng, setFinalPng] = useState<string | null>(null);
  const [genError, setGenError] = useState<string | null>(null);
  const [shareError, setShareError] = useState<string | null>(null);

  const handleUploaded = useCallback(async (_file: File, url: string, img: HTMLImageElement) => {
    setPhotoUrl(url);
    setPhotoImg(img);
    setPhotoTransform({ scale: 1, offsetX: 0, offsetY: 0 });

    const id = generateBuilderId();
    setBuilderId(id);
    try {
      const shareUrl = buildBuilderShareUrl(id);
      const qrDataUrl = await generateQRDataUrl(shareUrl);
      const img2 = await loadImage(qrDataUrl);
      setQrImg(img2);
    } catch {
      setQrImg(null);
    }
    setStep("edit");
  }, []);

  const cardData: BuilderCardData = useMemo(
    () => ({
      photo: photoImg,
      photoTransform,
      name: form.name,
      role: form.role,
      builderClass: form.builderClass,
      currentlyShipping: form.currentlyShipping,
      buildSignal: form.buildSignal,
      builderId: builderId ?? "",
      qrImage: qrImg,
    }),
    [photoImg, photoTransform, form, builderId, qrImg]
  );

  const canGenerate = form.name.trim() && form.role.trim() && form.builderClass;

  const handleGenerate = useCallback(async () => {
    if (!canGenerate || !builderId) return;
    setGenError(null);
    setStep("generating");
  }, [canGenerate, builderId]);

  const finishGeneration = useCallback(async () => {
    if (!builderId) return;
    try {
      const png = await exportBuilderCardPng(cardData);
      setFinalPng(png);

      try {
        const res = await fetch("/api/builder", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: builderId,
            name: form.name,
            role: form.role,
            builderClass: form.builderClass,
            currentlyShipping: form.currentlyShipping,
            buildSignal: form.buildSignal,
            pngDataUrl: png,
          }),
        });
        if (!res.ok) {
          setShareError("We couldn't create the share link, but your PNG is ready to download.");
        } else {
          setShareError(null);
        }
      } catch {
        setShareError("We couldn't create the share link, but your PNG is ready to download.");
      }

      setStep("result");
    } catch (err) {
      const message = err instanceof CanvasExportError ? err.message : "We couldn't build your frame. Try again.";
      setGenError(message);
      setStep("edit");
    }
  }, [builderId, cardData, form]);

  const handleReset = useCallback(() => {
    setStep("upload");
    setPhotoUrl(null);
    setPhotoImg(null);
    setPhotoTransform({ scale: 1, offsetX: 0, offsetY: 0 });
    setForm(emptyForm);
    setBuilderId(null);
    setQrImg(null);
    setFinalPng(null);
    setGenError(null);
    setShareError(null);
  }, []);

  return (
    <main className="min-h-screen bg-goa-green-950 pb-16">
      <header className="flex items-center justify-between px-5 py-5 sm:px-8">
        <Link href="/" className="font-display text-lg font-semibold uppercase tracking-wide text-goa-cream">
          HH Goa <span className="text-goa-yellow">2026</span>
        </Link>
        <span className="font-mono text-xs text-goa-cream/60">{EVENT.hashtags[0]}</span>
      </header>

      {step === "upload" && (
        <section className="px-5 pt-10 sm:px-8">
          <div className="mx-auto mb-8 max-w-xl text-center">
            <h1 className="font-display text-3xl font-semibold uppercase text-goa-cream sm:text-4xl">
              Frame your builder
            </h1>
            <p className="mt-2 text-goa-cream/75">Start with a real photo of you — no stock images.</p>
          </div>
          <UploadDropzone onUploaded={handleUploaded} />
        </section>
      )}

      {(step === "edit" || step === "generating" || step === "result") && photoUrl && (
        <section className="px-5 pt-6 sm:px-8">
          {step === "result" && finalPng ? (
            <ResultView
              finalPng={finalPng}
              builderId={builderId!}
              name={form.name}
              role={form.role}
              shareError={shareError}
              onReset={handleReset}
            />
          ) : (
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-[minmax(0,420px)_1fr] lg:items-start">
              <div className="order-2 space-y-6 lg:order-1">
                <div className="rounded-2xl border-[3px] border-goa-cream/15 bg-goa-green-800/40 p-5">
                  <h2 className="mb-3 font-display text-lg font-semibold uppercase tracking-wide text-goa-cream">
                    Position your photo
                  </h2>
                  <PhotoEditor imageUrl={photoUrl} transform={photoTransform} onChange={setPhotoTransform} />
                </div>

                <div className="rounded-2xl border-[3px] border-goa-cream/15 bg-goa-cream p-5">
                  <h2 className="mb-3 font-display text-lg font-semibold uppercase tracking-wide text-goa-green-950">
                    Builder details
                  </h2>
                  <BuilderForm values={form} onChange={setForm} />
                </div>

                {genError && (
                  <p role="alert" className="rounded-xl border-2 border-goa-pink bg-goa-pink/10 px-4 py-3 text-sm text-goa-pink">
                    {genError}
                  </p>
                )}

                <button
                  type="button"
                  disabled={!canGenerate}
                  onClick={handleGenerate}
                  className="w-full rounded-full border-[3px] border-goa-ink bg-goa-pink px-6 py-4 font-display text-lg font-semibold uppercase tracking-wide text-goa-white shadow-[5px_5px_0_var(--goa-ink)] transition disabled:cursor-not-allowed disabled:opacity-40 enabled:hover:-translate-y-0.5"
                >
                  Generate my frame
                </button>
              </div>

              <div className="order-1 lg:order-2 lg:sticky lg:top-8">
                <div className="mx-auto max-w-sm">
                  <CardCanvas data={cardData} designWidth={900} className="rounded-3xl shadow-2xl" />
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      <AnimatePresence>
        {step === "generating" && <GenerationOverlay onDone={finishGeneration} />}
      </AnimatePresence>
    </main>
  );
}

function ResultView({
  finalPng,
  builderId,
  name,
  role,
  shareError,
  onReset,
}: {
  finalPng: string;
  builderId: string;
  name: string;
  role: string;
  shareError: string | null;
  onReset: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mx-auto max-w-md text-center"
    >
      <h1 className="font-display text-2xl font-semibold uppercase tracking-wide text-goa-cream sm:text-3xl">
        Your builder frame is ready
      </h1>
      <div className="mx-auto mt-6 max-w-sm">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={finalPng}
          alt={`Generated HH Goa 2026 builder card for ${name}`}
          className="w-full rounded-3xl border-4 border-goa-ink shadow-2xl"
        />
      </div>
      <div className="mt-7">
        <ShareActions pngDataUrl={finalPng} builderId={builderId} name={name} role={role} shareError={shareError} />
      </div>
      <button
        type="button"
        onClick={onReset}
        className="mt-6 font-mono text-xs font-bold uppercase tracking-widest text-goa-cream/70 underline-offset-4 hover:text-goa-cream hover:underline"
      >
        Create another
      </button>
    </motion.div>
  );
}
