import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, PRODUCTS, productTitle, productsIn } from "@/lib/catalog";
import { absoluteUrl } from "@/lib/site";
import { Breadcrumbs } from "../components/breadcrumbs";
import { JsonLd } from "../components/json-ld";
import { DeadzStack } from "../components/deadz";
import { ProductGrid } from "../components/product-card";
import { Sticker } from "../components/zine";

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
    <div className="mx-auto max-w-[90rem] px-4 pt-8 md:px-8">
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
      <header className="relative mb-12 mt-6 border-b border-line pb-10">
        <h1 className="font-display text-[clamp(4.5rem,17vw,15rem)] uppercase leading-[0.8]">
          Shop <span className="block text-outline">everything</span>
        </h1>
        <DeadzStack live className="absolute right-0 top-0 hidden !w-[22vw] max-w-80 text-neon md:block" />
        <p className="mt-6 max-w-lg text-haze">The whole SS1 drop. Every piece RM 120, ordered on WhatsApp. Hit play on a sleeve to hear its beat.</p>
      </header>

      <div className="space-y-20">
        {CATEGORIES.map((c) => (
          <section key={c.slug} aria-labelledby={`cat-${c.slug}`}>
            <div className="mb-6 flex items-end justify-between gap-4">
              <h2 id={`cat-${c.slug}`} className="font-display text-5xl uppercase leading-none md:text-7xl">
                <Sticker tone="neon" rotate={-4} className="mb-3 !block w-fit text-xl md:text-2xl">
                  Side {c.side}
                </Sticker>
                {c.heading}
              </h2>
              <Link href={`/${c.slug}`} className="pb-1 font-display text-lg uppercase tracking-widest underline decoration-neon decoration-2 underline-offset-8 hover:text-neon">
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
