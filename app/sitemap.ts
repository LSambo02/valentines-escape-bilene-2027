import type { MetadataRoute } from "next";
import { bileneGuidePath, bileneGuideSlugs, bileneGuidesReviewed } from "@/lib/bilene-guides";
import { SITE_ORIGIN, SITE_URLS } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URLS.home, alternates: { languages: { en: SITE_URLS.home, "pt-MZ": SITE_URLS.portuguese, "x-default": SITE_URLS.home } } },
    { url: SITE_URLS.portuguese, alternates: { languages: { en: SITE_URLS.home, "pt-MZ": SITE_URLS.portuguese, "x-default": SITE_URLS.home } } },
    { url: SITE_URLS.travelGuide, changeFrequency: "monthly", priority: 0.8 },
    ...bileneGuideSlugs.map((guide) => ({
      url: new URL(bileneGuidePath(guide), SITE_ORIGIN).href,
      lastModified: bileneGuidesReviewed,
    })),
    { url: SITE_URLS.valentines, changeFrequency: "yearly", priority: 0.7 },
    { url: SITE_URLS.easter, changeFrequency: "yearly", priority: 0.7 },
  ];
}
