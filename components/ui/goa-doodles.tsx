/**
 * Original, lightweight SVG doodles in the HH Goa visual language.
 * No external images, no AI-generated art — hand-authored vector shapes
 * reused across the landing page, editor UI, and the generated card.
 */

type DoodleProps = {
  className?: string;
};

export function SunBurst({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="100" r="46" fill="var(--goa-yellow)" stroke="var(--goa-ink)" strokeWidth="4" />
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 360) / 12;
        return (
          <rect
            key={i}
            x="96"
            y="6"
            width="8"
            height="26"
            rx="4"
            fill="var(--goa-yellow)"
            stroke="var(--goa-ink)"
            strokeWidth="3"
            transform={`rotate(${angle} 100 100)`}
          />
        );
      })}
      <circle cx="84" cy="92" r="5" fill="var(--goa-ink)" />
      <circle cx="116" cy="92" r="5" fill="var(--goa-ink)" />
      <path d="M82 112 Q100 126 118 112" stroke="var(--goa-ink)" strokeWidth="4" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function PalmLeaf({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 160 220" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 210C20 210 30 120 90 70" stroke="var(--goa-ink)" strokeWidth="5" strokeLinecap="round" />
      <g stroke="var(--goa-ink)" strokeWidth="3.5" strokeLinecap="round">
        <path d="M90 70C60 55 30 55 10 40" fill="var(--goa-green-600)" />
        <path d="M90 70C55 40 40 20 30 5" fill="var(--goa-green-600)" />
        <path d="M90 70C70 30 70 10 75 -5" fill="var(--goa-green-600)" />
        <path d="M90 70C100 25 115 5 130 -5" fill="var(--goa-green-600)" />
        <path d="M90 70C120 40 140 25 155 15" fill="var(--goa-green-600)" />
        <path d="M90 70C130 60 150 60 160 55" fill="var(--goa-green-600)" />
      </g>
      <path
        d="M90 70C60 55 30 55 10 40C35 52 60 58 90 70Z M90 70C55 40 40 20 30 5C48 30 68 52 90 70Z M90 70C70 30 70 10 75 -5C74 15 78 45 90 70Z M90 70C100 25 115 5 130 -5C118 15 105 45 90 70Z M90 70C120 40 140 25 155 15C132 32 110 52 90 70Z M90 70C130 60 150 60 160 55C136 62 112 68 90 70Z"
        fill="var(--goa-green-600)"
      />
    </svg>
  );
}

export function WaveLine({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 400 40" className={className} preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M0 20 Q 25 4 50 20 T 100 20 T 150 20 T 200 20 T 250 20 T 300 20 T 350 20 T 400 20"
        stroke="var(--goa-ink)"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function GoanHouse({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 160 130" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="55" width="120" height="65" fill="var(--goa-cream)" stroke="var(--goa-ink)" strokeWidth="4" />
      <path d="M8 60L80 15L152 60Z" fill="var(--goa-orange)" stroke="var(--goa-ink)" strokeWidth="4" strokeLinejoin="round" />
      <rect x="68" y="80" width="24" height="40" fill="var(--goa-pink)" stroke="var(--goa-ink)" strokeWidth="3.5" />
      <rect x="34" y="70" width="22" height="22" fill="var(--goa-green-600)" stroke="var(--goa-ink)" strokeWidth="3" />
      <rect x="104" y="70" width="22" height="22" fill="var(--goa-green-600)" stroke="var(--goa-ink)" strokeWidth="3" />
      <line x1="20" y1="55" x2="140" y2="55" stroke="var(--goa-ink)" strokeWidth="3" />
    </svg>
  );
}

export function Scooter({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 200 120" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="46" cy="94" r="18" fill="var(--goa-cream)" stroke="var(--goa-ink)" strokeWidth="4" />
      <circle cx="150" cy="94" r="18" fill="var(--goa-cream)" stroke="var(--goa-ink)" strokeWidth="4" />
      <path
        d="M46 94 L64 60 L120 60 L150 94 M64 60 L64 34 L92 34 M92 34 Q100 34 100 44 L100 60"
        stroke="var(--goa-ink)"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M64 44 Q84 30 100 44" fill="var(--goa-pink)" stroke="var(--goa-ink)" strokeWidth="3.5" />
      <rect x="112" y="48" width="26" height="18" rx="4" fill="var(--goa-yellow)" stroke="var(--goa-ink)" strokeWidth="3.5" />
    </svg>
  );
}

export function StickerBadge({
  className,
  label,
  bg = "var(--goa-pink)",
  color = "var(--goa-white)",
  rotate = -6,
}: DoodleProps & { label: string; bg?: string; color?: string; rotate?: number }) {
  return (
    <div
      className={`inline-flex items-center justify-center rounded-full border-[3px] border-goa-ink px-4 py-1.5 font-display font-semibold uppercase tracking-wide shadow-[3px_3px_0_var(--goa-ink)] ${className ?? ""}`}
      style={{ background: bg, color, transform: `rotate(${rotate}deg)` }}
    >
      {label}
    </div>
  );
}

export function TornEdge({ className, flip = false }: DoodleProps & { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 400 24"
      className={className}
      preserveAspectRatio="none"
      style={{ transform: flip ? "scaleY(-1)" : undefined }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M0 0 L0 12 L14 4 L28 16 L42 6 L56 18 L70 4 L84 14 L98 2 L112 16 L126 6 L140 18 L154 4 L168 14 L182 2 L196 16 L210 6 L224 18 L238 4 L252 14 L266 2 L280 16 L294 6 L308 18 L322 4 L336 14 L350 2 L364 16 L378 6 L392 18 L400 10 L400 0 Z"
        fill="currentColor"
      />
    </svg>
  );
}
