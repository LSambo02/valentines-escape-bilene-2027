import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Leolindo Services — Bilene Concierge",
    short_name: "Leolindo",
    description: "Concierge, events, stays and experiences in Bilene, Mozambique.",
    start_url: "/",
    display: "standalone",
    background_color: "#071b2d",
    theme_color: "#071b2d",
    lang: "en",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
