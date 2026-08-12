"use client";

import { useCallback, useRef, useState } from "react";
import type { PhotoTransform } from "@/lib/canvas/renderBuilderCard";

type Props = {
  imageUrl: string;
  transform: PhotoTransform;
  onChange: (t: PhotoTransform) => void;
};

const FRAME_RATIO = 1020 / 620; // matches the photo panel ratio in renderBuilderCard

export function PhotoEditor({ imageUrl, transform, onChange }: Props) {
  const boxRef = useRef<HTMLDivElement>(null);
  const dragState = useRef<{ startX: number; startY: number; startOffset: PhotoTransform } | null>(null);
  const [dragging, setDragging] = useState(false);

  const clamp = (v: number) => Math.max(-1, Math.min(1, v));

  const onPointerDown = useCallback(
    (e: React.PointerEvent) => {
      (e.target as Element).setPointerCapture(e.pointerId);
      dragState.current = { startX: e.clientX, startY: e.clientY, startOffset: transform };
      setDragging(true);
    },
    [transform]
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!dragState.current || !boxRef.current) return;
      const rect = boxRef.current.getBoundingClientRect();
      const dx = (e.clientX - dragState.current.startX) / rect.width;
      const dy = (e.clientY - dragState.current.startY) / rect.height;
      onChange({
        ...transform,
        offsetX: clamp(dragState.current.startOffset.offsetX - dx * 2),
        offsetY: clamp(dragState.current.startOffset.offsetY - dy * 2),
      });
    },
    [transform, onChange]
  );

  const onPointerUp = useCallback(() => {
    dragState.current = null;
    setDragging(false);
  }, []);

  return (
    <div className="space-y-4">
      <div
        ref={boxRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        className={`relative w-full touch-none overflow-hidden rounded-2xl border-[3px] border-goa-ink bg-goa-ink/5 ${
          dragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        style={{ aspectRatio: FRAME_RATIO }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- object URL from user upload, not optimizable */}
        <img
          src={imageUrl}
          alt="Your uploaded photo, positioned inside the builder card frame"
          draggable={false}
          className="pointer-events-none absolute left-1/2 top-1/2 h-full w-full select-none object-cover"
          style={{
            transform: `translate(-50%, -50%) scale(${transform.scale}) translate(${
              transform.offsetX * 18
            }%, ${transform.offsetY * 18}%)`,
          }}
        />
        <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-goa-ink/10" />
      </div>
      <p className="text-center font-mono text-[11px] uppercase tracking-wide text-goa-ink/50">
        Drag the photo to reposition
      </p>

      <div className="flex items-center gap-3">
        <span className="font-mono text-xs text-goa-ink/60">Zoom</span>
        <input
          type="range"
          min={1}
          max={2.5}
          step={0.01}
          value={transform.scale}
          onChange={(e) => onChange({ ...transform, scale: parseFloat(e.target.value) })}
          className="h-2 flex-1 cursor-pointer accent-goa-pink"
          aria-label="Zoom"
        />
        <button
          type="button"
          onClick={() => onChange({ scale: 1, offsetX: 0, offsetY: 0 })}
          className="rounded-full border-2 border-goa-ink px-3 py-1.5 font-mono text-[11px] font-bold uppercase text-goa-ink transition hover:bg-goa-ink hover:text-goa-cream"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
