"use client";

import { useCallback, useRef, useState } from "react";
import { motion } from "framer-motion";
import { validateFile, loadImageFromFile, UploadError } from "@/lib/image/imageUtils";
import { convertHeicToJpeg, isHeicFile } from "@/lib/image/heic";

type Props = {
  onUploaded: (file: File, imageUrl: string, img: HTMLImageElement) => void;
};

export function UploadDropzone({ onUploaded }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const processFile = useCallback(
    async (file: File) => {
      setError(null);
      setIsProcessing(true);
      try {
        validateFile(file);
        let workingFile = file;
        if (isHeicFile(file)) {
          try {
            workingFile = await convertHeicToJpeg(file);
          } catch {
            throw new UploadError("heic-failed", "We couldn't process that HEIC photo. Try JPG instead.");
          }
        }
        const img = await loadImageFromFile(workingFile);
        const url = URL.createObjectURL(workingFile);
        onUploaded(workingFile, url, img);
      } catch (err) {
        if (err instanceof UploadError) {
          setError(err.message);
        } else {
          setError("We couldn't build your frame. Try again.");
        }
      } finally {
        setIsProcessing(false);
      }
    },
    [onUploaded]
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files?.[0];
      if (file) processFile(file);
    },
    [processFile]
  );

  return (
    <div className="mx-auto w-full max-w-xl">
      <motion.button
        type="button"
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={onDrop}
        whileTap={{ scale: 0.98 }}
        className={`flex w-full flex-col items-center justify-center gap-4 rounded-3xl border-[3px] border-dashed px-8 py-16 text-center transition-colors ${
          isDragging
            ? "border-goa-yellow bg-goa-green-800/60"
            : "border-goa-cream/40 bg-goa-green-800/30 hover:border-goa-yellow/70"
        }`}
      >
        <span className="flex h-16 w-16 items-center justify-center rounded-full border-[3px] border-goa-ink bg-goa-yellow font-display text-3xl text-goa-ink shadow-[3px_3px_0_var(--goa-ink)]">
          +
        </span>
        <span className="font-display text-xl font-semibold uppercase tracking-wide text-goa-cream sm:text-2xl">
          {isProcessing ? "Reading your photo…" : "Upload your photo"}
        </span>
        <span className="font-mono text-xs uppercase tracking-widest text-goa-cream/60">
          JPG · PNG · HEIC · tap or drag &amp; drop
        </span>
      </motion.button>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/heic,image/heif,.jpg,.jpeg,.png,.heic,.heif"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) processFile(file);
          e.target.value = "";
        }}
      />

      {error && (
        <motion.p
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          role="alert"
          className="mt-4 rounded-xl border-2 border-goa-pink bg-goa-pink/10 px-4 py-3 text-center text-sm font-medium text-goa-pink"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
}
