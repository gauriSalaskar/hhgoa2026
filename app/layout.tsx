import type { Metadata } from "next";
import { SITE_URL, EVENT } from "@/lib/config";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${EVENT.name} — Frame Your Builder`,
  description: EVENT.tagline,
  openGraph: {
    title: `${EVENT.name} — Frame Your Builder`,
    description: EVENT.tagline,
    url: SITE_URL,
    siteName: `${EVENT.name} — Frame Your Builder`,
    images: [{ url: "/brand/og-default.png", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${EVENT.name} — Frame Your Builder`,
    description: EVENT.tagline,
    images: ["/brand/og-default.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-goa-cream text-goa-ink antialiased">{children}</body>
    </html>
  );
}
