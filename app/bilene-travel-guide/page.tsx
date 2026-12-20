import type { Metadata } from "next";
import { GuidePage } from "@/components/discovery-pages";
import { SITE_URLS } from "@/lib/site-config";

const title = "Bilene Travel Guide: Everything You Need to Know | Leolindo";
const description = "Planning a trip to Bilene, Mozambique? Discover where to stay, things to do, when to visit and practical travel tips from people who know Bilene.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: SITE_URLS.travelGuide },
  openGraph: { type: "article", locale: "en_MZ", url: SITE_URLS.travelGuide, siteName: "Leolindo Services", title, description, images: [{ url: SITE_URLS.socialImage, width: 1200, height: 630, alt: "A practical travel guide to Bilene, Mozambique" }] },
  twitter: { card: "summary_large_image", title, description, images: [SITE_URLS.socialImage] },
};

const faq = [
  ["What is there to do in Bilene?", "Popular possibilities include time beside the Uembje Lagoon, boat trips and, depending on operators and conditions, canoeing, kayaking, fishing, jet skiing, quad biking and 4×4 outings."],
  ["How long does it take to drive from Maputo to Bilene?", "Allow roughly three hours in normal conditions, but traffic, roadworks, weather and stops can make the journey longer."],
  ["What is the best time to visit Bilene?", "That depends on your preferences. The cooler, drier months are often comfortable for outdoor plans, while summer is hotter, more humid and can be wetter. Holiday weekends are usually busier."],
  ["Where should I stay in Bilene?", "Choose according to group size, budget, privacy, self-catering needs, vehicle access and whether you prefer a central, lagoon-side or quieter location."],
  ["Can someone help me organise a holiday in Bilene?", "Yes. Leolindo can help identify accommodation and coordinate activities and additional services according to your dates, group, preferences and budget."],
  ["Does Leolindo sell holiday packages?", "No. Leolindo provides personalised coordination. Accommodation and experiences are explored for each request and remain subject to current partner availability."],
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Article", "@id": `${SITE_URLS.travelGuide}#article`, headline: "Everything you need to know before travelling to Bilene", description, mainEntityOfPage: SITE_URLS.travelGuide, image: SITE_URLS.socialImage, inLanguage: "en", author: { "@id": SITE_URLS.organizationId }, publisher: { "@id": SITE_URLS.organizationId }, about: { "@type": "Place", name: "Praia do Bilene, Mozambique" } },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE_URLS.home }, { "@type": "ListItem", position: 2, name: "Bilene travel guide", item: SITE_URLS.travelGuide }] },
    { "@type": "FAQPage", mainEntity: faq.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) },
  ],
};

export default function BileneTravelGuidePage() {
  return <GuidePage structuredData={structuredData} />;
}
