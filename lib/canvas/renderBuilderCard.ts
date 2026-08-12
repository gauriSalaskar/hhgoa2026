import { roundRect, wrapText, fitText, handDrawnBorder, drawSticker, drawCoverImage } from "./canvasUtils";
import { EVENT } from "@/lib/config";

export type PhotoTransform = {
  scale: number; // 1 = fit, >1 = zoomed in
  offsetX: number; // -1..1
  offsetY: number; // -1..1
};

export type BuilderCardData = {
  photo: HTMLImageElement | null;
  photoTransform: PhotoTransform;
  name: string;
  role: string;
  builderClass: string;
  currentlyShipping?: string;
  buildSignal?: string[];
  builderId: string;
  qrImage: HTMLImageElement | null;
};

const COLORS = {
  green950: "#073B2C",
  green800: "#0E5C43",
  green600: "#158A5F",
  yellow: "#FFD23F",
  pink: "#FF2E7E",
  cream: "#FFF3DF",
  orange: "#FF7A29",
  ink: "#0B1F16",
  white: "#FFFDF8",
};

/**
 * Renders the full HH Goa 2026 Builder Card onto the given canvas context.
 * The context's canvas dimensions define the render resolution — call this
 * against a small canvas for a live preview and a large one for final export.
 * Rendering order follows: background -> decoration -> branding -> photo
 * frame -> photo -> name -> role -> metadata -> builder id -> qr -> hashtags
 * -> finishing details.
 */
export function renderBuilderCard(ctx: CanvasRenderingContext2D, data: BuilderCardData) {
  const canvas = ctx.canvas;
  const W = canvas.width;
  const H = canvas.height;
  const s = W / 1200; // scale factor relative to the 1200x1500 design base

  ctx.clearRect(0, 0, W, H);

  // ---------- 1. Background ----------
  const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
  bgGrad.addColorStop(0, COLORS.green950);
  bgGrad.addColorStop(1, "#0A4735");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // ---------- 2. Decorative Goa illustrations ----------
  drawSunBurst(ctx, W - 150 * s, 130 * s, 78 * s, s);
  drawWaveBand(ctx, 0, H - 250 * s, W, s);
  drawPalmSilhouette(ctx, -30 * s, H - 60 * s, 260 * s, s);
  drawPalmSilhouette(ctx, W - 130 * s, H - 40 * s, 190 * s, s, true);
  drawBoatDoodle(ctx, W * 0.62, H - 232 * s, 120 * s, s);
  drawDots(ctx, 60 * s, 300 * s, s);
  drawShell(ctx, W - 40 * s, H - 300 * s, 22 * s, s);

  // ---------- 3. Event branding (top) ----------
  ctx.save();
  ctx.fillStyle = COLORS.cream;
  ctx.font = `600 ${54 * s}px "Fredoka", sans-serif`;
  ctx.textBaseline = "alphabetic";
  ctx.fillText("HH GOA", 56 * s, 92 * s);
  ctx.fillStyle = COLORS.yellow;
  ctx.fillText("2026", 56 * s, 148 * s);
  ctx.font = `700 ${16 * s}px "Space Mono", monospace`;
  ctx.fillStyle = "rgba(255,243,223,0.8)";
  ctx.fillText("HACKER HOUSE GOA", 58 * s, 172 * s);
  ctx.restore();

  // Builder class sticker, top-right-ish
  drawSticker(ctx, W - 190 * s, 210 * s, data.builderClass || "BUILDER", {
    bg: COLORS.pink,
    color: COLORS.white,
    fontSize: 20 * s,
    paddingX: 18 * s,
    paddingY: 12 * s,
    rotationDeg: 6,
    borderColor: COLORS.ink,
    borderWidth: 3 * s,
  });

  // ---------- 4 & 5. Photo frame + user photo (largest element) ----------
  const photoX = 90 * s;
  const photoY = 250 * s;
  const photoW = W - 180 * s;
  const photoH = 560 * s;
  const rotation = -1 * (Math.PI / 180);

  ctx.save();
  ctx.translate(photoX + photoW / 2, photoY + photoH / 2);
  ctx.rotate(rotation);
  ctx.translate(-(photoX + photoW / 2), -(photoY + photoH / 2));

  // frame backing (cream mat)
  ctx.fillStyle = COLORS.cream;
  roundRect(ctx, photoX - 14 * s, photoY - 14 * s, photoW + 28 * s, photoH + 28 * s, 20 * s);
  ctx.fill();

  if (data.photo) {
    ctx.save();
    roundRect(ctx, photoX, photoY, photoW, photoH, 10 * s);
    ctx.clip();
    drawCoverImage(
      ctx,
      data.photo,
      photoX,
      photoY,
      photoW,
      photoH,
      data.photoTransform.scale,
      data.photoTransform.offsetX,
      data.photoTransform.offsetY
    );
    ctx.restore();
  } else {
    ctx.fillStyle = "#DCEFE4";
    roundRect(ctx, photoX, photoY, photoW, photoH, 10 * s);
    ctx.fill();
    ctx.fillStyle = COLORS.green800;
    ctx.font = `500 ${20 * s}px "Space Grotesk", sans-serif`;
    ctx.textAlign = "center";
    ctx.fillText("Your photo goes here", photoX + photoW / 2, photoY + photoH / 2);
    ctx.textAlign = "left";
  }

  handDrawnBorder(ctx, photoX - 14 * s, photoY - 14 * s, photoW + 28 * s, photoH + 28 * s, 20 * s, COLORS.ink, 5 * s, 3);
  ctx.restore();

  // washi-tape corner accents (signature motif)
  drawTape(ctx, photoX + 30 * s, photoY - 6 * s, 90 * s, 32 * s, -8, COLORS.yellow);
  drawTape(ctx, photoX + photoW - 60 * s, photoY + photoH - 10 * s, 90 * s, 32 * s, 6, COLORS.orange);

  // ---------- 6 & 7. Name + role ----------
  const infoTop = photoY + photoH + 90 * s;
  ctx.save();
  ctx.fillStyle = COLORS.white;
  ctx.font = `600 ${56 * s}px "Fredoka", sans-serif`;
  const displayName = data.name ? fitText(ctx, data.name.toUpperCase(), W - 120 * s) : "";
  if (displayName) ctx.fillText(displayName, 60 * s, infoTop);

  if (data.role) {
    ctx.font = `700 ${22 * s}px "Space Mono", monospace`;
    ctx.fillStyle = COLORS.yellow;
    const displayRole = fitText(ctx, data.role, W - 120 * s);
    ctx.fillText(displayRole, 60 * s, infoTop + 40 * s);
  }
  ctx.restore();

  // ---------- 8. Builder metadata (currently shipping / build signal) ----------
  let metaY = infoTop + (data.role ? 86 * s : 44 * s);

  if (data.currentlyShipping) {
    ctx.save();
    ctx.font = `400 ${17 * s}px "Space Grotesk", sans-serif`;
    ctx.fillStyle = "rgba(255,253,248,0.6)";
    ctx.fillText("CURRENTLY SHIPPING", 60 * s, metaY);
    ctx.font = `500 ${20 * s}px "Space Grotesk", sans-serif`;
    ctx.fillStyle = COLORS.cream;
    const lines = wrapText(ctx, data.currentlyShipping, 60 * s, metaY + 28 * s, W - 120 * s, 26 * s);
    metaY += 28 * s + lines * 26 * s;
    ctx.restore();
  }

  if (data.buildSignal && data.buildSignal.length > 0) {
    let chipX = 60 * s;
    const chipY = metaY + 20 * s;
    ctx.save();
    for (const signal of data.buildSignal) {
      ctx.font = `700 ${15 * s}px "Space Mono", monospace`;
      const textW = ctx.measureText(signal).width;
      const chipW = textW + 24 * s;
      const chipH = 34 * s;
      if (chipX + chipW > W - 60 * s) break; // keep single row, avoid overflow
      roundRect(ctx, chipX, chipY, chipW, chipH, chipH / 2);
      ctx.strokeStyle = COLORS.green600;
      ctx.fillStyle = "rgba(21,138,95,0.25)";
      ctx.fill();
      ctx.lineWidth = 2 * s;
      ctx.stroke();
      ctx.fillStyle = COLORS.cream;
      ctx.textBaseline = "middle";
      ctx.fillText(signal, chipX + 12 * s, chipY + chipH / 2 + 1 * s);
      ctx.textBaseline = "alphabetic";
      chipX += chipW + 10 * s;
    }
    ctx.restore();
    metaY = chipY + 34 * s;
  }

  // ---------- 8b. Fill empty space with a Goa passport-stamp badge ----------
  // Only draws if there's enough clear vertical room between the metadata
  // block and the footer, so it never collides with dynamic-length content.
  const stampBandTop = H - 330 * s;
  const stampRadius = 60 * s;
  if (metaY < stampBandTop - 10 * s) {
    drawGoaStamp(ctx, W - 210 * s, stampBandTop + stampRadius, stampRadius, s);
  }

  // ---------- 9 & 10. Builder ID + QR ----------
  const footerY = H - 210 * s;
  ctx.save();
  ctx.strokeStyle = "rgba(255,243,223,0.25)";
  ctx.lineWidth = 2 * s;
  ctx.beginPath();
  ctx.moveTo(60 * s, footerY);
  ctx.lineTo(W - 60 * s, footerY);
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.font = `400 ${14 * s}px "Space Mono", monospace`;
  ctx.fillStyle = "rgba(255,243,223,0.55)";
  ctx.fillText("BUILDER ID", 60 * s, footerY + 30 * s);
  ctx.font = `700 ${26 * s}px "Space Mono", monospace`;
  ctx.fillStyle = COLORS.yellow;
  ctx.fillText(data.builderId, 60 * s, footerY + 62 * s);

  ctx.font = `500 ${15 * s}px "Space Grotesk", sans-serif`;
  ctx.fillStyle = "rgba(255,243,223,0.7)";
  ctx.fillText(EVENT.location.toUpperCase(), 60 * s, footerY + 90 * s);
  ctx.fillText(EVENT.dates, 60 * s, footerY + 111 * s);
  ctx.restore();

  if (data.qrImage) {
    const qrSize = 96 * s;
    const qrX = W - 60 * s - qrSize;
    const qrY = footerY + 20 * s;
    ctx.save();
    ctx.fillStyle = COLORS.cream;
    roundRect(ctx, qrX - 10 * s, qrY - 10 * s, qrSize + 20 * s, qrSize + 20 * s, 12 * s);
    ctx.fill();
    ctx.drawImage(data.qrImage, qrX, qrY, qrSize, qrSize);
    ctx.restore();
  }

  // ---------- 11. Hashtags ----------
  ctx.save();
  ctx.font = `700 ${22 * s}px "Space Mono", monospace`;
  ctx.fillStyle = COLORS.pink;
  ctx.textAlign = "left";
  ctx.fillText(EVENT.hashtags.join("   •   "), 60 * s, footerY + 154 * s);
  ctx.restore();

  // ---------- 12. Decorative finishing ----------
  handDrawnBorder(ctx, 16 * s, 16 * s, W - 32 * s, H - 32 * s, 26 * s, "rgba(255,243,223,0.35)", 2 * s, 7);
}

function drawSunBurst(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, s: number) {
  ctx.save();
  ctx.translate(cx, cy);
  for (let i = 0; i < 10; i++) {
    ctx.rotate((Math.PI * 2) / 10);
    ctx.fillStyle = COLORS.yellow;
    ctx.globalAlpha = 0.9;
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.55);
    ctx.lineTo(4 * s, -r);
    ctx.lineTo(-4 * s, -r);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
  ctx.save();
  ctx.fillStyle = COLORS.yellow;
  ctx.globalAlpha = 0.95;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawWaveBand(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, s: number) {
  ctx.save();
  ctx.globalAlpha = 0.14;
  ctx.strokeStyle = COLORS.cream;
  ctx.lineWidth = 3 * s;
  for (let row = 0; row < 3; row++) {
    ctx.beginPath();
    const waveY = y + row * 22 * s;
    ctx.moveTo(x, waveY);
    for (let px = 0; px <= w; px += 40 * s) {
      ctx.quadraticCurveTo(px + 10 * s, waveY - 10 * s, px + 20 * s, waveY);
    }
    ctx.stroke();
  }
  ctx.restore();
}

function drawPalmSilhouette(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  s: number,
  mirror = false
) {
  ctx.save();
  ctx.globalAlpha = 0.22;
  ctx.strokeStyle = COLORS.cream;
  ctx.lineWidth = 4 * s;
  const dir = mirror ? -1 : 1;
  ctx.beginPath();
  ctx.moveTo(x + dir * size * 0.2, y);
  ctx.quadraticCurveTo(x + dir * size * 0.3, y - size * 0.5, x + dir * size * 0.55, y - size * 0.7);
  ctx.stroke();
  const fronds = 5;
  for (let i = 0; i < fronds; i++) {
    const angle = (Math.PI / fronds) * i - Math.PI * 0.15;
    ctx.beginPath();
    ctx.moveTo(x + dir * size * 0.55, y - size * 0.7);
    ctx.quadraticCurveTo(
      x + dir * size * 0.55 + dir * Math.cos(angle) * size * 0.35,
      y - size * 0.7 - Math.sin(angle) * size * 0.1,
      x + dir * size * 0.55 + dir * Math.cos(angle) * size * 0.6,
      y - size * 0.7 + Math.sin(angle) * size * 0.25
    );
    ctx.stroke();
  }
  ctx.restore();
}

/** A small sailing-boat doodle sitting on the wave line. */
function drawBoatDoodle(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, s: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = 0.5;
  ctx.strokeStyle = COLORS.cream;
  ctx.lineWidth = 3 * s;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  // hull
  ctx.beginPath();
  ctx.moveTo(-size * 0.32, 0);
  ctx.quadraticCurveTo(0, size * 0.16, size * 0.32, 0);
  ctx.stroke();

  // mast
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, -size * 0.55);
  ctx.stroke();

  // sail
  ctx.beginPath();
  ctx.moveTo(2 * s, -size * 0.5);
  ctx.lineTo(size * 0.26, -size * 0.12);
  ctx.lineTo(2 * s, -size * 0.1);
  ctx.closePath();
  ctx.stroke();
  ctx.restore();
}

/** A tiny scalloped seashell accent. */
function drawShell(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, s: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = 0.45;
  ctx.strokeStyle = COLORS.cream;
  ctx.lineWidth = 2.5 * s;
  ctx.lineCap = "round";
  const ribs = 6;
  for (let i = 0; i <= ribs; i++) {
    const angle = Math.PI + (Math.PI / ribs) * i;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(angle) * r, Math.sin(angle) * r * 0.8);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(0, 0, r, Math.PI, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

/** A rotated "passport stamp" style badge — fills empty space with a strong Goa motif. */
function drawGoaStamp(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, s: number) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((-9 * Math.PI) / 180);
  ctx.globalAlpha = 0.9;

  // dotted outer ring
  ctx.strokeStyle = COLORS.yellow;
  ctx.lineWidth = 2.5 * s;
  ctx.setLineDash([4 * s, 6 * s]);
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // inner solid ring
  ctx.strokeStyle = COLORS.cream;
  ctx.globalAlpha = 0.7;
  ctx.lineWidth = 1.5 * s;
  ctx.beginPath();
  ctx.arc(0, 0, r - 9 * s, 0, Math.PI * 2);
  ctx.stroke();

  // curved "GOA" label along the top arc
  ctx.globalAlpha = 1;
  ctx.fillStyle = COLORS.yellow;
  ctx.font = `700 ${18 * s}px "Fredoka", sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const text = "GOA";
  const startAngle = -Math.PI / 2 - 0.55;
  const angleStep = 1.1 / (text.length - 1 || 1);
  for (let i = 0; i < text.length; i++) {
    const angle = startAngle + angleStep * i;
    ctx.save();
    ctx.rotate(angle + Math.PI / 2);
    ctx.translate(0, -(r - 22 * s));
    ctx.fillText(text[i], 0, 0);
    ctx.restore();
  }

  // small palm + sun icon in the center
  ctx.strokeStyle = COLORS.cream;
  ctx.lineWidth = 2 * s;
  ctx.globalAlpha = 0.85;
  ctx.beginPath();
  ctx.arc(0, 6 * s, 6 * s, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 4; i++) {
    const a = (Math.PI / 2) * i + Math.PI / 4;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 8 * s, 6 * s + Math.sin(a) * 8 * s);
    ctx.lineTo(Math.cos(a) * 12 * s, 6 * s + Math.sin(a) * 12 * s);
    ctx.stroke();
  }

  ctx.font = `700 ${9 * s}px "Space Mono", monospace`;
  ctx.fillStyle = COLORS.cream;
  ctx.globalAlpha = 0.75;
  ctx.fillText("EST. 2026", 0, r - 22 * s);

  ctx.restore();
}

function drawDots(ctx: CanvasRenderingContext2D, x: number, y: number, s: number) {
  ctx.save();
  ctx.fillStyle = COLORS.pink;
  ctx.globalAlpha = 0.5;
  const positions = [
    [0, 0],
    [18, 6],
    [8, 20],
  ];
  for (const [dx, dy] of positions) {
    ctx.beginPath();
    ctx.arc(x + dx * s, y + dy * s, 4 * s, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawTape(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  w: number,
  h: number,
  rotateDeg: number,
  color: string
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((rotateDeg * Math.PI) / 180);
  ctx.globalAlpha = 0.85;
  ctx.fillStyle = color;
  ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.strokeStyle = "rgba(11,31,22,0.5)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(-w / 2, -h / 2, w, h);
  ctx.restore();
}