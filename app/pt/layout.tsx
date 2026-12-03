import type { Metadata } from "next";
import DocumentLanguage from "./document-language";

export const metadata: Metadata = {
  title: "Concierge, Eventos & Experiências em Bilene | Leolindo Serviços",
  description: "Concierge local em Bilene para retiros corporativos, encontros familiares, momentos especiais, passeios de barco, actividades e apoio à estadia.",
  keywords: ["concierge Bilene", "eventos em Bilene", "retiros corporativos Moçambique", "passeios de barco Bilene", "alojamento Bilene", "Leolindo Serviços"],
  alternates: {
    canonical: "/pt",
    languages: { "en": "/", "pt-MZ": "/pt", "x-default": "/" },
  },
  openGraph: {
    type: "website",
    locale: "pt_MZ",
    alternateLocale: ["en_MZ"],
    url: "/pt",
    siteName: "Leolindo Serviços",
    title: "Bilene, coordenado com intenção | Leolindo Serviços",
    description: "Concierge local para eventos, retiros, momentos especiais, passeios e estadias em Bilene, Moçambique.",
    images: [{ url: "/assets/leolindo-social-preview.png", width: 1200, height: 630, alt: "Leolindo Serviços — concierge, eventos, estadias e experiências em Bilene" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bilene, coordenado com intenção | Leolindo Serviços",
    description: "Concierge local para eventos, retiros, momentos especiais, passeios e estadias em Bilene, Moçambique.",
    images: ["/assets/leolindo-social-preview.png"],
  },
  other: { "content-language": "pt-MZ" },
};

export default function PortugueseLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div lang="pt-MZ">
      <DocumentLanguage />
      {children}
    </div>
  );
}
