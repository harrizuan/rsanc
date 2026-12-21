import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, PRODUCTS, productTitle, productsIn } from "@/lib/catalog";
import { absoluteUrl } from "@/lib/site";
import { Breadcrumbs } from "../components/breadcrumbs";
import { JsonLd } from "../components/json-ld";
import { ProductGrid } from "../components/product-card";

const title = "Shop Malaysian Streetwear | Caps & Oversized Tees";
const description =
  "Shop the full RSANC DEADZ SS1 drop: black and white trucker caps and oversized graphic tees from Malaysia. RM 120 each, ordered on WhatsApp.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/shop" },
  openGraph: { title, description, url: "/shop" },
  twitter: { title, description },
};

export default function ShopPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pt-8 md:px-8">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Shop all",
          description,
          url: absoluteUrl("/shop"),
          mainEntity: {
            "@type": "ItemList",
            itemListElement: PRODUCTS.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: absoluteUrl(`/products/${p.handle}`),
              name: productTitle(p),
            })),
          },
        }}
      />
      <Breadcrumbs items={[{ name: "Shop all", href: "/shop" }]} />
      <header className="mb-10 mt-8 border-b border-line pb-8">
        <h1 className="font-display text-6xl uppercase leading-none md:text-8xl">Shop all</h1>
        <p className="mt-4 max-w-lg text-haze">The whole SS1 drop. Every piece RM 120, ordered on WhatsApp.</p>
      </header>

      <div className="space-y-20">
        {CATEGORIES.map((c) => (
          <section key={c.slug} aria-labelledby={`cat-${c.slug}`}>
            <div className="mb-6 flex items-end justify-between gap-4">
              <h2 id={`cat-${c.slug}`} className="font-display text-4xl uppercase md:text-5xl">
                {c.heading}
              </h2>
              <Link href={`/${c.slug}`} className="pb-1 text-sm underline underline-offset-4 hover:text-neon">
                View {c.name.toLowerCase()}
              </Link>
            </div>
            <ProductGrid products={productsIn(c.slug)} priorityCount={2} />
          </section>
        ))}
      </div>
    </div>
  );
}
