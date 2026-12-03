import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://valentines-escape-bilene-2027.poetic-boot-3961.chatgpt.site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Bilene Concierge, Events & Experiences | Leolindo Services",
  description: "Local concierge in Bilene for corporate retreats, family gatherings, special occasions, boat trips, activities and stay coordination. Plan on WhatsApp.",
  applicationName: "Leolindo Services",
  authors: [{ name: "Leolindo Production, Events & Services" }],
  creator: "Leolindo Production, Events & Services",
  publisher: "Leolindo Production, Events & Services",
  category: "Travel and event services",
  keywords: ["Bilene concierge", "Bilene events", "corporate retreats Mozambique", "Bilene boat trips", "Bilene accommodation support", "special occasions Bilene", "event planning Mozambique", "Leolindo Services"],
  alternates: {
    canonical: "/",
    languages: { "en": "/", "pt-MZ": "/pt", "x-default": "/" },
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  openGraph: {
    type: "website",
    locale: "en_MZ",
    alternateLocale: ["pt_MZ"],
    url: "/",
    siteName: "Leolindo Services",
    title: "Bilene, beautifully coordinated | Leolindo Services",
    description: "Local concierge for events, retreats, special occasions, tours and stays in Bilene, Mozambique.",
    images: [{ url: "/assets/leolindo-social-preview.png", width: 1200, height: 630, alt: "Leolindo Services — Bilene concierge, events, stays and experiences" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bilene, beautifully coordinated | Leolindo Services",
    description: "Local concierge for events, retreats, special occasions, tours and stays in Bilene, Mozambique.",
    images: ["/assets/leolindo-social-preview.png"],
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/favicon.ico", type: "image/x-icon", sizes: "64x64" }, { url: "/favicon.png", type: "image/png", sizes: "64x64" }, { url: "/icon-192.png", type: "image/png", sizes: "192x192" }],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
  other: { "geo.placename": "Bilene, Mozambique", "theme-color": "#071b2d" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
