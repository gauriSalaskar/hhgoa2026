"use client";

import { useEffect, useRef } from "react";
import { renderBuilderCard, type BuilderCardData } from "@/lib/canvas/renderBuilderCard";

type Props = {
  data: BuilderCardData;
  /** Design-resolution width; height is derived from the fixed 4:5 aspect ratio. */
  designWidth?: number;
  className?: string;
};

const ASPECT = 4 / 5;

export function CardCanvas({ data, designWidth = 900, className }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let cancelled = false;

    const draw = async () => {
      // Ensure the custom fonts are loaded before drawing text so the
      // exported PNG doesn't silently fall back to a system font.
      try {
        await document.fonts.ready;
      } catch {
        /* fonts API not available — proceed anyway */
      }
      if (cancelled) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = designWidth * dpr;
      const height = Math.round((designWidth / ASPECT) * dpr);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      renderBuilderCard(ctx, data);
    };

    draw();
    return () => {
      cancelled = true;
    };
  }, [data, designWidth]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ width: "100%", aspectRatio: "4 / 5", display: "block" }}
      role="img"
      aria-label={`HH Goa 2026 builder card preview for ${data.name || "your builder identity"}`}
    />
  );
}
