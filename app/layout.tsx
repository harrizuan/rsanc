import type { Metadata, Viewport } from "next";
import { Anton, Sedgwick_Ave_Display, Space_Grotesk } from "next/font/google";
import { SITE, absoluteUrl } from "@/lib/site";
import { Cursor } from "./components/cursor";
import { Header } from "./components/header";
import { Footer } from "./components/footer";
import { JsonLd } from "./components/json-ld";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const scrawl = Sedgwick_Ave_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-sedgwick",
  display: "swap",
});

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | Streetwear from Malaysia`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [...SITE.keywords],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  category: "fashion",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: SITE.locale,
    url: "/",
    title: `${SITE.name} | Streetwear from Malaysia`,
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} | Streetwear from Malaysia`,
    description: SITE.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

const organizationLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ClothingStore",
      "@id": absoluteUrl("/#store"),
      name: SITE.name,
      alternateName: ["RSANC", "R Sanc", "RSANC DEADZ Malaysia"],
      url: SITE.url,
      logo: absoluteUrl("/images/logo.png"),
      image: absoluteUrl("/images/logo.png"),
      description: SITE.description,
      slogan: SITE.tagline,
      priceRange: "RM 120",
      currenciesAccepted: SITE.currency,
      areaServed: { "@type": "Country", name: "Malaysia" },
      address: { "@type": "PostalAddress", addressCountry: SITE.country },
      telephone: `+${SITE.whatsapp}`,
      sameAs: [SITE.instagram],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: `+${SITE.whatsapp}`,
        url: `https://wa.me/${SITE.whatsapp}`,
        areaServed: "MY",
        availableLanguage: ["en", "ms"],
      },
    },
    {
      "@type": "WebSite",
      "@id": absoluteUrl("/#website"),
      name: SITE.name,
      url: SITE.url,
      inLanguage: "en-MY",
      publisher: { "@id": absoluteUrl("/#store") },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-MY" className={`${spaceGrotesk.variable} ${anton.variable} ${scrawl.variable}`}>
      <body className="bg-ink font-sans text-bone">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-neon focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <JsonLd data={organizationLd} />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <div aria-hidden="true" className="scanlines" />
        <div aria-hidden="true" className="film" />
        <Cursor />
      </body>
    </html>
  );
}
