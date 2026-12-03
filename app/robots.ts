import type { MetadataRoute } from "next";

const siteUrl = "https://valentines-escape-bilene-2027.poetic-boot-3961.chatgpt.site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/"] },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
