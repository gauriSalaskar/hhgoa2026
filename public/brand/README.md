# Brand assets

This app currently ships an **original, text-based HH Goa 2026 wordmark**
(see `components/landing/Navbar.tsx`, `components/landing/Footer.tsx`, and
the branding block in `lib/canvas/renderBuilderCard.ts`) plus an original
default OG image (`og-default.png`) generated in the project's own visual
style. No official logo has been invented or guessed at.

**If official HH Goa / Hacker House Goa 2026 logo files become available:**

1. Drop them in this folder, e.g. `hhgoa-logo.svg` / `hhgoa-logo.png`.
2. Swap the text wordmark in `Navbar.tsx` / `Footer.tsx` for an `<Image>` of
   the real logo.
3. Replace the "HH GOA 2026 / HACKER HOUSE GOA" text block in
   `renderBuilderCard.ts` (search for `// ---------- 3. Event branding`)
   with a `drawImage` call using the official logo.
4. Regenerate `og-default.png` (1200x630) using the official mark.

Do not stretch, recolor, or otherwise distort the official logo when it's
added — render it at its native aspect ratio.
