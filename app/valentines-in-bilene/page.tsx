import type { Metadata } from "next";
import { SeasonalPage } from "@/components/discovery-pages";
import { SITE_URLS } from "@/lib/site-config";

const title = "Valentine's Day in Bilene – Personalised Romantic Escapes | Leolindo";
const description = "Planning a romantic Valentine's weekend in Bilene? Leolindo helps you find accommodation, discover experiences and coordinate a personalised getaway in Mozambique.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: SITE_URLS.valentines },
  openGraph: { type: "website", locale: "en_MZ", url: SITE_URLS.valentines, siteName: "Leolindo Services", title, description, images: [{ url: SITE_URLS.socialImage, width: 1200, height: 630, alt: "A personalised romantic escape in Bilene with Leolindo Services" }] },
  twitter: { card: "summary_large_image", title, description, images: [SITE_URLS.socialImage] },
};

const faq = [
  ["Can Leolindo help me find accommodation in Bilene for Valentine's Day?", "Yes. Leolindo helps travellers identify accommodation according to their dates, budget and requirements. Every option remains subject to current property availability."],
  ["Is Bilene suitable for a romantic weekend?", "Yes. The lagoon, beach setting and range of locally available dining and outdoor experiences make Bilene well suited to a personalised couple's escape."],
  ["Can Leolindo arrange a romantic dinner or sunset boat trip?", "Leolindo can explore suitable dining, boat and celebration arrangements with local partners for your dates. Availability and conditions are confirmed before arrangements are made."],
  ["Do you sell a Valentine's package?", "No. There is no fixed programme or package. Accommodation, experiences and special details are coordinated around what the couple wants and the budget they set."],
  ["How early should we enquire?", "Earlier enquiries provide more options on popular dates, but availability is never guaranteed. Share your preferred dates and requirements so current possibilities can be checked."],
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Service", "@id": `${SITE_URLS.valentines}#service`, name: "Personalised Valentine's travel coordination in Bilene", serviceType: "Travel concierge and local coordination", provider: { "@id": SITE_URLS.localBusinessId }, areaServed: { "@type": "Place", name: "Bilene, Mozambique" }, url: SITE_URLS.valentines, description },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE_URLS.home }, { "@type": "ListItem", position: 2, name: "Valentine's Day in Bilene", item: SITE_URLS.valentines }] },
    { "@type": "FAQPage", mainEntity: faq.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) },
  ],
};

export default function ValentinesPage() {
  return <SeasonalPage content={{
    path: "/valentines-in-bilene",
    campaign: "valentines_2027",
    heroImage: "/assets/bilene-valentines-hero.webp",
    heroAlt: "Couple sharing a quiet romantic moment beside the water in Bilene",
    eyebrow: "Valentine's in Bilene",
    title: "Valentine's Day, beautifully coordinated.",
    lead: "A quiet weekend by the lagoon, a sunset together, or something a little more special. Tell us how you would like to spend Valentine's Day in Bilene, and we will help bring it together.",
    introEyebrow: "Time for the two of you",
    introTitle: <>More presence.<br />Fewer details to manage.</>,
    introCopy: <><p>A romantic trip does not need a fixed schedule. It needs the right setting, a pace that feels natural and a few details chosen with intention.</p><p>Leolindo helps coordinate the parts you want support with, while leaving you room to enjoy Bilene your way.</p></>,
    stories: [
      { eyebrow: "Accommodation", title: "A stay that feels right for two.", text: "Tell us the dates, budget, preferred atmosphere and practical needs. We will help identify suitable accommodation and confirm what is genuinely available.", image: "/assets/leolindo-bilene-concierge-hero.webp", alt: "A welcoming accommodation setting beside the Bilene lagoon", bullets: ["Privacy preferences", "Budget guidance", "Location choices", "Current availability checks"] },
      { eyebrow: "Shared experiences", title: "Make space for a memorable moment.", text: "A sunset boat trip, time by the water, horse riding where a suitable operator is available, or an unhurried meal can all be explored as individual possibilities.", image: "/assets/leolindo-boat-experience.webp", alt: "A boat experience on the Bilene lagoon at golden hour", bullets: ["Sunset possibilities", "Lagoon activities", "Dining ideas", "Local coordination"] },
      { eyebrow: "Special details", title: "Personal touches, thoughtfully arranged.", text: "If you are celebrating an anniversary, proposal or simply time together, share the idea. We can explore décor, dining and other personalised requests with local partners.", image: "/assets/valentines-dinner-evening.webp", alt: "Intimate sunset dinner setting prepared in Bilene", bullets: ["Intimate settings", "Personalised décor", "Celebration support", "Partner coordination"] },
    ],
    possibilities: [
      { label: "Slow", title: "A quiet lagoon weekend", text: "A comfortable stay, relaxed meals and time together without filling every hour." },
      { label: "Outdoors", title: "Sunset on the water", text: "Explore a boat experience or another lagoon activity, subject to weather and operator availability." },
      { label: "Personal", title: "A moment made for you", text: "Add a dinner, décor or celebration detail that reflects the reason you are travelling." },
    ],
    faq,
    enquiryTransition: "Tell us what would make the time feel special — your preferred dates, atmosphere, budget and any details you already have in mind. We will explore the right accommodation and experiences without placing you into a fixed programme.",
    structuredData,
  }} />;
}
