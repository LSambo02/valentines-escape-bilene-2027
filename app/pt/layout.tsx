import type { Metadata } from "next";
import { SITE_URLS } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Concierge, Eventos & Experiências em Bilene | Leolindo Serviços",
  description: "Concierge local em Bilene para retiros corporativos, encontros familiares, momentos especiais, passeios de barco, actividades e apoio à estadia.",
  keywords: ["concierge Bilene", "eventos em Bilene", "retiros corporativos Moçambique", "passeios de barco Bilene", "alojamento Bilene", "Leolindo Serviços"],
  alternates: {
    canonical: SITE_URLS.portuguese,
    languages: { "en": SITE_URLS.home, "pt-MZ": SITE_URLS.portuguese, "x-default": SITE_URLS.home },
  },
  openGraph: {
    type: "website",
    locale: "pt_MZ",
    alternateLocale: ["en_MZ"],
    url: SITE_URLS.portuguese,
    siteName: "Leolindo Serviços",
    title: "Bilene, coordenado com intenção | Leolindo Serviços",
    description: "Concierge local para eventos, retiros, momentos especiais, passeios e estadias em Bilene, Moçambique.",
    images: [{ url: SITE_URLS.socialImage, width: 1200, height: 630, alt: "Leolindo Serviços — concierge, eventos, estadias e experiências em Bilene" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bilene, coordenado com intenção | Leolindo Serviços",
    description: "Concierge local para eventos, retiros, momentos especiais, passeios e estadias em Bilene, Moçambique.",
    images: [SITE_URLS.socialImage],
  },
  other: { "content-language": "pt-MZ" },
};

export default function PortugueseLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div lang="pt-MZ">{children}</div>;
}
