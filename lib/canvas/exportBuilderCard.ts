import { renderBuilderCard, type BuilderCardData } from "./renderBuilderCard";

const EXPORT_WIDTH = 1800; // sharp on both mobile and desktop, 4:5 -> 1800x2250
const EXPORT_HEIGHT = 2250;

export class CanvasExportError extends Error {}

/** Renders the builder card at high resolution and returns a PNG data URL. */
export async function exportBuilderCardPng(data: BuilderCardData): Promise<string> {
  try {
    await document.fonts.ready;
  } catch {
    /* proceed without waiting if unsupported */
  }

  const canvas = document.createElement("canvas");
  canvas.width = EXPORT_WIDTH;
  canvas.height = EXPORT_HEIGHT;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new CanvasExportError("We couldn't build your frame. Try again.");
  }

  try {
    renderBuilderCard(ctx, data);
    return canvas.toDataURL("image/png");
  } catch {
    throw new CanvasExportError("We couldn't build your frame. Try again.");
  }
}

export function dataUrlToBlob(dataUrl: string): Blob {
  const [meta, base64] = dataUrl.split(",");
  const mimeMatch = meta.match(/data:(.*);base64/);
  const mime = mimeMatch ? mimeMatch[1] : "image/png";
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return new Blob([bytes], { type: mime });
}

export function downloadDataUrl(dataUrl: string, filename: string) {
  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
