import type { Metadata } from "next";
import { headers } from "next/headers";
import { MarketingConsent } from "@/components/marketing-consent";
import { SITE_ORIGIN, SITE_URLS } from "@/lib/site-config";
import "./globals.css";

const GOOGLE_TAG_MANAGER_ID = "GTM-TKB8SZKZ";

const googleTagManagerScript = `
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GOOGLE_TAG_MANAGER_ID}');
`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: "Bilene Concierge, Events & Experiences | Leolindo Services",
  description: "Local concierge in Bilene for corporate retreats, family gatherings, special occasions, boat trips, activities and stay coordination. Plan on WhatsApp.",
  applicationName: "Leolindo Services",
  authors: [{ name: "Leolindo Production, Events & Services" }],
  creator: "Leolindo Production, Events & Services",
  publisher: "Leolindo Production, Events & Services",
  category: "Travel and event services",
  keywords: ["Bilene concierge", "Bilene events", "corporate retreats Mozambique", "Bilene boat trips", "Bilene accommodation support", "special occasions Bilene", "event planning Mozambique", "Leolindo Services"],
  alternates: {
    canonical: SITE_URLS.home,
    languages: { "en": SITE_URLS.home, "pt-MZ": SITE_URLS.portuguese, "x-default": SITE_URLS.home },
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  openGraph: {
    type: "website",
    locale: "en_MZ",
    alternateLocale: ["pt_MZ"],
    url: SITE_URLS.home,
    siteName: "Leolindo Services",
    title: "Bilene, beautifully coordinated | Leolindo Services",
    description: "Local concierge for events, retreats, special occasions, tours and stays in Bilene, Mozambique.",
    images: [{ url: SITE_URLS.socialImage, width: 1200, height: 630, alt: "Leolindo Services — Bilene concierge, events, stays and experiences" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bilene, beautifully coordinated | Leolindo Services",
    description: "Local concierge for events, retreats, special occasions, tours and stays in Bilene, Mozambique.",
    images: [SITE_URLS.socialImage],
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/favicon.ico", type: "image/x-icon", sizes: "64x64" }, { url: "/favicon.png", type: "image/png", sizes: "64x64" }, { url: "/icon-192.png", type: "image/png", sizes: "192x192" }],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
  other: { "geo.placename": "Bilene, Mozambique", "theme-color": "#071b2d" },
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const requestHeaders = await headers();
  const language = requestHeaders.get("x-leolindo-document-language") === "pt-MZ" ? "pt-MZ" : "en";

  return (
    <html lang={language}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: googleTagManagerScript }} />
      </head>
      <body>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GOOGLE_TAG_MANAGER_ID}`}
            height="0"
            width="0"
            title="Google Tag Manager"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {children}
        <MarketingConsent language={language} />
      </body>
    </html>
  );
}
