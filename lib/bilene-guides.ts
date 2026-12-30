export const bileneGuideRoot = "/bilene-travel-guide";

export const bileneGuides = {
  "from-south-africa": {
    label: "Driving and border crossings",
    title: "Driving to Bilene from South Africa",
    description: "Drive to Bilene from Johannesburg, Pretoria, Mbombela in Mpumalanga or Durban. Compare drive times, border documents, tolls and route maps.",
    image: { file: "leolindo-bilene-concierge-hero.webp", width: 1774, height: 887, alt: "A family arrives at a lakeside welcome at sunset" },
  },
  "things-to-do": {
    label: "Markets, food and the lagoon",
    title: "Things to do in Bilene beyond your resort",
    description: "Explore Bilene Market, Rua Marginal, Uembje Lagoon, the lagoon mouth and Nhabanga with map pins and ideas for independent days out.",
    image: { file: "leolindo-boat-experience.webp", width: 1752, height: 897, alt: "A group wearing life jackets rides in a small boat" },
  },
  "trip-budget": {
    label: "Trip budget in rand and meticais",
    title: "What a Bilene trip costs for South Africans",
    description: "Compare example Bilene road-trip budgets in ZAR and MZN for a couple, four friends and a family of four, with dated price references.",
    image: { file: "valentines-dinner-evening.webp", width: 1600, height: 818, alt: "Two people share a meal at a table beside the water" },
  },
  "three-day-itinerary": {
    label: "Three days in Bilene",
    title: "A three-day Bilene itinerary for friends or couples",
    description: "An independent three-day plan with a town and market afternoon, a flexible lagoon day and a daylight departure.",
    image: { file: "leolindo-boat-experience.webp", width: 1752, height: 897, alt: "Passengers on a small boat on blue lagoon water" },
  },
  "practical-guide": {
    label: "Practical tips and packing",
    title: "Bilene practical travel guide",
    description: "Get ready for Bilene with advice on meticais, cards, mobile data, power, Portuguese phrases, road access, water safety and packing.",
    image: { file: "leolindo-bilene-concierge-hero.webp", width: 1774, height: 887, alt: "Travellers with bags arrive beside the water" },
  },
} as const;

export type BileneGuideSlug = keyof typeof bileneGuides;

export const bileneGuideSlugs = Object.keys(bileneGuides) as BileneGuideSlug[];
export const bileneGuidesReviewed = "2026-12-29";

export function bileneGuidePath(slug: BileneGuideSlug) {
  return `${bileneGuideRoot}/${slug}`;
}
