const OFFICIAL_SITE_ORIGIN = "https://www.leolindo.online";

function getSiteOrigin() {
  const configuredOrigin = process.env.NEXT_PUBLIC_SITE_URL ?? OFFICIAL_SITE_ORIGIN;
  const normalizedOrigin = configuredOrigin.replace(/\/+$/, "");
  const parsedOrigin = new URL(normalizedOrigin);

  if (parsedOrigin.origin !== normalizedOrigin) {
    throw new Error("NEXT_PUBLIC_SITE_URL must be an origin without a path, query, or fragment.");
  }

  if (process.env.NODE_ENV === "production" && normalizedOrigin !== OFFICIAL_SITE_ORIGIN) {
    throw new Error(`Production NEXT_PUBLIC_SITE_URL must be ${OFFICIAL_SITE_ORIGIN}.`);
  }

  return normalizedOrigin;
}

export const SITE_ORIGIN = getSiteOrigin();

export const SITE_URLS = {
  home: `${SITE_ORIGIN}/`,
  portuguese: `${SITE_ORIGIN}/pt`,
  travelGuide: `${SITE_ORIGIN}/bilene-travel-guide`,
  valentines: `${SITE_ORIGIN}/valentines-in-bilene`,
  easter: `${SITE_ORIGIN}/easter-in-bilene`,
  socialImage: `${SITE_ORIGIN}/assets/leolindo-social-preview.png`,
  logo: `${SITE_ORIGIN}/assets/leolindo-logo-transparent.png`,
  organizationId: `${SITE_ORIGIN}/#organization`,
  websiteId: `${SITE_ORIGIN}/#website`,
  localBusinessId: `${SITE_ORIGIN}/#localbusiness`,
  serviceCatalogId: `${SITE_ORIGIN}/#service-catalog`,
} as const;
