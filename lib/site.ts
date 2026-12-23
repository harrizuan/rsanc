/**
 * Brand-wide settings. Change contact details here once and every page,
 * WhatsApp link and structured-data block picks them up.
 */
export const SITE = {
  name: "RSANC DEADZ",
  shortName: "RSANC",
  url: "https://rsancdeadz.com",
  locale: "en_MY",
  country: "MY",
  currency: "MYR",
  tagline: "Streetwear from Malaysia",
  description:
    "RSANC DEADZ is a Malaysian streetwear label. Shop the SS1 drop: embroidered trucker caps and oversized graphic tees, RM 120 each. Order on WhatsApp.",
  whatsapp: "60109513908", // +60 10-951 3908
  whatsappDisplay: "+60 10-951 3908",
  instagram: "https://www.instagram.com/yvesrsanc",
  instagramHandle: "@yvesrsanc",
  keywords: [
    "RSANC",
    "RSANC DEADZ",
    "R Sanc",
    "Malaysian streetwear",
    "streetwear Malaysia",
    "local brand Malaysia",
    "baju streetwear",
    "trucker cap Malaysia",
    "topi trucker",
    "oversized tee Malaysia",
    "graphic tee Malaysia",
    "baju oversized",
  ],
} as const;

export function absoluteUrl(path = "/") {
  return new URL(path, SITE.url).toString();
}

/** Builds a wa.me link with a ready-to-send message. */
export function whatsappLink(message: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

/**
 * Link-preview tags for a page. A page that sets its own openGraph replaces
 * the layout's, image included, so the share image has to be named here.
 */
export function social(title: string, description: string, url: string) {
  const images = [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${SITE.name}, ${SITE.tagline}` }];
  return {
    openGraph: { type: "website" as const, siteName: SITE.name, locale: SITE.locale, title, description, url, images },
    twitter: { card: "summary_large_image" as const, title, description, images },
  };
}
