export function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number | { tl: number; tr: number; br: number; bl: number }
) {
  const radius = typeof r === "number" ? { tl: r, tr: r, br: r, bl: r } : r;
  ctx.beginPath();
  ctx.moveTo(x + radius.tl, y);
  ctx.lineTo(x + w - radius.tr, y);
  ctx.arcTo(x + w, y, x + w, y + radius.tr, radius.tr);
  ctx.lineTo(x + w, y + h - radius.br);
  ctx.arcTo(x + w, y + h, x + w - radius.br, y + h, radius.br);
  ctx.lineTo(x + radius.bl, y + h);
  ctx.arcTo(x, y + h, x, y + h - radius.bl, radius.bl);
  ctx.lineTo(x, y + radius.tl);
  ctx.arcTo(x, y, x + radius.tl, y, radius.tl);
  ctx.closePath();
}

/** Draws text wrapped to a max width, returning the number of lines drawn. */
export function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  align: "left" | "center" = "left"
): number {
  const words = text.split(" ");
  let line = "";
  const lines: string[] = [];
  for (const word of words) {
    const testLine = line ? `${line} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = testLine;
    }
  }
  if (line) lines.push(line);

  const prevAlign = ctx.textAlign;
  ctx.textAlign = align;
  lines.forEach((l, i) => {
    ctx.fillText(l, x, y + i * lineHeight);
  });
  ctx.textAlign = prevAlign;
  return lines.length;
}

/** Truncates text with an ellipsis so it fits within maxWidth. */
export function fitText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string {
  if (ctx.measureText(text).width <= maxWidth) return text;
  let truncated = text;
  while (truncated.length > 1 && ctx.measureText(truncated + "…").width > maxWidth) {
    truncated = truncated.slice(0, -1);
  }
  return truncated + "…";
}

/** A slightly irregular "hand-drawn" rounded border, drawn with tiny jitter. */
export function handDrawnBorder(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  radius: number,
  strokeStyle: string,
  lineWidth: number,
  seed = 1
) {
  const jitter = (n: number) => Math.sin(n * 12.9898 * seed) * 1.6;
  ctx.save();
  ctx.strokeStyle = strokeStyle;
  ctx.lineWidth = lineWidth;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.beginPath();
  const steps = 40;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const perim = 2 * (w + h);
    const d = t * perim;
    let px = 0;
    let py = 0;
    if (d < w) {
      px = x + d;
      py = y;
    } else if (d < w + h) {
      px = x + w;
      py = y + (d - w);
    } else if (d < 2 * w + h) {
      px = x + w - (d - w - h);
      py = y + h;
    } else {
      px = x;
      py = y + h - (d - 2 * w - h);
    }
    px += jitter(i);
    py += jitter(i + 50);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.stroke();
  ctx.restore();
}

/** Draws a rotated rounded "sticker" with centered text. */
export function drawSticker(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  text: string,
  opts: {
    bg: string;
    color: string;
    fontSize: number;
    paddingX: number;
    paddingY: number;
    rotationDeg: number;
    borderColor?: string;
    borderWidth?: number;
    font?: string;
  }
) {
  ctx.save();
  ctx.font = opts.font ?? `700 ${opts.fontSize}px "Fredoka", sans-serif`;
  const textWidth = ctx.measureText(text).width;
  const w = textWidth + opts.paddingX * 2;
  const h = opts.fontSize + opts.paddingY * 2;

  ctx.translate(cx, cy);
  ctx.rotate((opts.rotationDeg * Math.PI) / 180);

  roundRect(ctx, -w / 2, -h / 2, w, h, h / 2);
  ctx.fillStyle = opts.bg;
  ctx.fill();
  if (opts.borderColor) {
    ctx.lineWidth = opts.borderWidth ?? 3;
    ctx.strokeStyle = opts.borderColor;
    ctx.stroke();
  }

  ctx.fillStyle = opts.color;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 0, opts.fontSize * 0.02);
  ctx.restore();

  return { w, h };
}

/** Draws an image cropped/positioned to cover a target rect, honoring scale + offset (0-1 normalized). */
export function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: CanvasImageSource & { width: number; height: number },
  destX: number,
  destY: number,
  destW: number,
  destH: number,
  scale: number,
  offsetX: number,
  offsetY: number
) {
  const imgRatio = img.width / img.height;
  const destRatio = destW / destH;

  let baseW: number;
  let baseH: number;
  if (imgRatio > destRatio) {
    baseH = destH;
    baseW = destH * imgRatio;
  } else {
    baseW = destW;
    baseH = destW / imgRatio;
  }

  const drawW = baseW * scale;
  const drawH = baseH * scale;

  // offsetX/offsetY range -1..1, representing how far the image can pan
  // within the overflow created by scale, centered by default.
  const maxPanX = Math.max(0, (drawW - destW) / 2);
  const maxPanY = Math.max(0, (drawH - destH) / 2);

  const cx = destX + destW / 2 - offsetX * maxPanX;
  const cy = destY + destH / 2 - offsetY * maxPanY;

  ctx.save();
  roundRect(ctx, destX, destY, destW, destH, 0);
  ctx.clip();
  ctx.drawImage(img, cx - drawW / 2, cy - drawH / 2, drawW, drawH);
  ctx.restore();
}
