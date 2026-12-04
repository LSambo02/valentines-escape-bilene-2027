import type { MetadataRoute } from "next";
import { SITE_URLS } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URLS.home, alternates: { languages: { en: SITE_URLS.home, "pt-MZ": SITE_URLS.portuguese, "x-default": SITE_URLS.home } } },
    { url: SITE_URLS.portuguese, alternates: { languages: { en: SITE_URLS.home, "pt-MZ": SITE_URLS.portuguese, "x-default": SITE_URLS.home } } },
  ];
}
