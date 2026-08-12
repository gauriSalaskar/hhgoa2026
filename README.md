# HH Goa 2026 — Frame Your Builder

Upload a real photo, get a real HH Goa 2026 builder card, download the PNG,
share it to X. No login, no AI-generated art, no stock photos, no mock data.

## Stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS · Framer Motion ·
`heic2any` · `qrcode` · Canvas API · Vercel Blob (public sharing)

Everything image-related — HEIC conversion, cropping/zoom, and the final
card render — happens client-side in the browser. The server only handles
publishing the already-generated PNG so it has a public, shareable URL.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. Uploading a photo, positioning it, filling in
builder details, and downloading a PNG all work with zero configuration.

## Environment variables

Copy `.env.example` to `.env.local` and fill in:

- **`NEXT_PUBLIC_APP_URL`** — your production URL. Embedded in the X share
  intent and OG metadata. Required before deploying; the app never
  hardcodes `localhost`.
- **`BLOB_READ_WRITE_TOKEN`** — a [Vercel Blob](https://vercel.com/docs/storage/vercel-blob)
  token. Required for `/builder/[id]` public pages and X-card previews to
  work after deployment (Vercel's serverless filesystem is ephemeral, so
  without this the "publish" step falls back to local disk, which is a
  dev-only convenience — see `lib/share/builderStore.ts`).

## Deploying

1. Push this repo to GitHub.
2. Import it into Vercel.
3. Add a Blob store (Storage → Blob) and copy `BLOB_READ_WRITE_TOKEN` into
   the project's environment variables.
4. Set `NEXT_PUBLIC_APP_URL` to the assigned `*.vercel.app` domain (or your
   custom domain).
5. Redeploy. `/builder/[id]` pages and X share links will now resolve
   publicly, and OG previews will show the real generated card.

## Project structure

```
app/
  page.tsx                landing page
  create/page.tsx          upload -> editor -> form -> preview -> result, one flow
  builder/[id]/page.tsx     public builder card page + dynamic OG metadata
  api/builder/route.ts      POST: publish a generated card
  api/builder/[id]/route.ts GET: fetch a published card's metadata

components/
  landing/    upload/    photo-editor/    builder-form/
  builder-preview/   builder-card/   share/   ui/

lib/
  canvas/renderBuilderCard.ts   the single source of truth for the card's
                                 visual design — used by both the live
                                 preview canvas and the high-res PNG export
  canvas/exportBuilderCard.ts   offscreen high-res render -> PNG data URL
  image/heic.ts, imageUtils.ts  HEIC conversion + upload validation
  qr/generateQR.ts              real QR codes via `qrcode`
  builder/generateBuilderId.ts  HH-GOA-XXXX id generation
  share/x.ts                    X share intent + caption
  share/builderStore.ts         Vercel Blob (prod) / local disk (dev) storage
```

## Design notes

The visual language (deep tropical green, bright yellow, hot pink, warm
cream, small orange accents) and all decorative artwork (palm leaves, sun,
waves, Goan house, scooter, stickers, hand-drawn borders) are original
hand-authored SVG/Canvas — no stock imagery, no AI-generated art. Official
HH Goa 2026 brand assets, if provided, should be dropped into `public/brand/`
to replace the current text-based wordmark.
