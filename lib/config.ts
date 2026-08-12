/**
 * Central configuration for HH Goa 2026 — Frame Your Builder.
 *
 * NEXT_PUBLIC_APP_URL must be set to the real production deployment URL
 * (e.g. https://frame.hhgoa.dev) before deploying. It is what gets embedded
 * in the X share intent and the dynamic OG metadata — never hardcode
 * localhost anywhere else in the app, always import SITE_URL from here.
 */
function resolveSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_APP_URL;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv.replace(/\/+$/, "");
  }
  // Vercel exposes the deployment URL automatically at build/runtime.
  const vercelUrl = process.env.NEXT_PUBLIC_VERCEL_URL || process.env.VERCEL_URL;
  if (vercelUrl) {
    return `https://${vercelUrl.replace(/\/+$/, "")}`;
  }
  // Local dev fallback only — never shipped to a real share intent in prod
  // because NEXT_PUBLIC_APP_URL should always be set on Vercel.
  return "http://localhost:3000";
}

export const SITE_URL = resolveSiteUrl();

export const EVENT = {
  name: "HH Goa 2026",
  fullName: "Hacker House Goa 2026",
  location: "Goa, India",
  dates: "28–31 Oct 2026",
  hashtags: ["#FrameInGoa", "#HHGoa2026"],
  tagline: "Turn your photo into your HH Goa builder identity.",
} as const;

export const BUILDER_CLASSES = [
  "THE SHIPPER",
  "THE ARCHITECT",
  "THE HACKER",
  "THE CREATOR",
  "THE DEBUGGER",
  "THE BUILDER",
] as const;

export type BuilderClass = (typeof BUILDER_CLASSES)[number];

export const BUILD_SIGNALS = [
  "AI",
  "WEB3",
  "FULL STACK",
  "MOBILE",
  "DESIGN",
  "HARDWARE",
] as const;

export type BuildSignal = (typeof BUILD_SIGNALS)[number];
