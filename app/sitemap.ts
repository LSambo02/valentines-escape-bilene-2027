import type { MetadataRoute } from "next";

const siteUrl = "https://valentines-escape-bilene-2027.poetic-boot-3961.chatgpt.site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: siteUrl, lastModified, changeFrequency: "monthly", priority: 1, alternates: { languages: { en: siteUrl, "pt-MZ": `${siteUrl}/pt`, "x-default": siteUrl } } },
    { url: `${siteUrl}/pt`, lastModified, changeFrequency: "monthly", priority: 0.9, alternates: { languages: { en: siteUrl, "pt-MZ": `${siteUrl}/pt`, "x-default": siteUrl } } },
  ];
}
