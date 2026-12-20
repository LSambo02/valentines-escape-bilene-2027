import type { Metadata } from "next";
import { SeasonalPage } from "@/components/discovery-pages";
import { SITE_URLS } from "@/lib/site-config";

const title = "Easter Holidays in Bilene, Mozambique | Leolindo";
const description = "Planning your Easter holidays in Bilene? Find personalised support with accommodation, family experiences and everything you need for a memorable beach getaway.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: SITE_URLS.easter },
  openGraph: { type: "website", locale: "en_MZ", url: SITE_URLS.easter, siteName: "Leolindo Services", title, description, images: [{ url: SITE_URLS.socialImage, width: 1200, height: 630, alt: "Easter holidays beside the Bilene lagoon with Leolindo Services" }] },
  twitter: { card: "summary_large_image", title, description, images: [SITE_URLS.socialImage] },
};

const faq = [
  ["Is Bilene a good destination for Easter with children?", "Bilene can work well for families because the lagoon setting supports relaxed beach days and a range of possible outdoor activities. Adults should still check current water, weather and operator conditions."],
  ["Can Leolindo help find Easter accommodation for a group?", "Yes. Share your dates, group size, room needs, budget and preferences. Leolindo can identify suitable options, subject to current availability."],
  ["Can Leolindo coordinate accommodation and activities?", "Yes. Accommodation, activities, meals and other local details can be coordinated through one conversation, while each part remains personalised rather than bundled into a package."],
  ["When is Easter Sunday in 2027?", "Easter Sunday falls on 28 March in 2027. This page uses an evergreen URL and will be updated for future Easter dates."],
  ["Do you guarantee availability over Easter?", "No. Easter is a popular travel period and availability changes. Leolindo confirms current options with partners after receiving your requirements."],
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Service", "@id": `${SITE_URLS.easter}#service`, name: "Personalised Easter holiday coordination in Bilene", serviceType: "Travel concierge and local coordination", provider: { "@id": SITE_URLS.localBusinessId }, areaServed: { "@type": "Place", name: "Bilene, Mozambique" }, url: SITE_URLS.easter, description },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE_URLS.home }, { "@type": "ListItem", position: 2, name: "Easter in Bilene", item: SITE_URLS.easter }] },
    { "@type": "FAQPage", mainEntity: faq.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) },
  ],
};

export default function EasterPage() {
  return <SeasonalPage content={{
    path: "/easter-in-bilene",
    campaign: "easter_2027",
    heroImage: "/assets/leolindo-boat-experience.webp",
    heroAlt: "Family and friends enjoying time together on the Bilene lagoon",
    eyebrow: "Easter holidays · Bilene",
    title: "Easter in Bilene, beautifully coordinated.",
    lead: "More time with the people who matter, fewer details to worry about. From finding the right place to stay to discovering experiences everyone can enjoy, we will help you plan Easter in Bilene your way.",
    introEyebrow: "A shared holiday",
    introTitle: <>Bring everyone together.<br />We will help with the details.</>,
    introCopy: <><p>Easter in Bilene can be a family beach break, a few days with friends or a quieter escape for two. The best plan starts with the people coming and what each person needs.</p><p>For 2027, Easter Sunday is 28 March. Enquiring early gives us more time to check suitable options, but no accommodation or activity is guaranteed until confirmed.</p></>,
    stories: [
      { eyebrow: "Accommodation", title: "The right space for your group.", text: "A couple, an extended family and a group of friends need different things. We help narrow the search by dates, rooms, privacy, self-catering needs, access and budget.", image: "/assets/leolindo-bilene-concierge-hero.webp", alt: "Group arriving at a prepared setting beside the Bilene lagoon", bullets: ["Group-size matching", "Room requirements", "Self-catering needs", "Availability checks"] },
      { eyebrow: "Days together", title: "Activities for different ages and energies.", text: "Boat trips, lagoon time, water activities and other local experiences can be considered individually, with current conditions and operator requirements confirmed first.", image: "/assets/leolindo-boat-experience.webp", alt: "Family and friends on a boat trip across the Bilene lagoon", bullets: ["Boat trip ideas", "Family beach time", "Group experiences", "Flexible pacing"] },
      { eyebrow: "Holiday support", title: "One conversation for the moving parts.", text: "We can help align accommodation, dining ideas, activities and practical logistics so the group spends less time coordinating separate providers.", image: "/assets/leolindo-corporate-retreat.webp", alt: "A group sharing a thoughtfully coordinated outdoor meal in Bilene", bullets: ["Dining coordination", "Arrival planning", "Partner liaison", "Special requests"] },
    ],
    possibilities: [
      { label: "Families", title: "Easy days by the lagoon", text: "Build the plan around children, rest, meals and a comfortable pace for the whole family." },
      { label: "Friends", title: "Shared experiences", text: "Choose a few group activities and leave enough room for unplanned time together." },
      { label: "Couples", title: "A quieter Easter escape", text: "Find a stay and a rhythm that suits two, with special details only where you want them." },
    ],
    faq,
    enquiryTransition: "Share your Easter dates, group size, accommodation needs and the kinds of days you are imagining. We will help connect the pieces and confirm what is currently possible for your group.",
    structuredData,
  }} />;
}
