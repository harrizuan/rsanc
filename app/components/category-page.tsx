import type { Metadata } from "next";
import { getCategory, productTitle, productsIn, type CategorySlug } from "@/lib/catalog";
import { absoluteUrl } from "@/lib/site";
import { Breadcrumbs } from "./breadcrumbs";
import { JsonLd } from "./json-ld";
import { ProductGrid } from "./product-card";
import { Sticker } from "./zine";

export function categoryMetadata(slug: CategorySlug): Metadata {
  const c = getCategory(slug);
  const title = `${c.heading} Malaysia | ${c.name}`;
  return {
    title,
    description: c.description,
    alternates: { canonical: `/${c.slug}` },
    openGraph: { title, description: c.description, url: `/${c.slug}` },
    twitter: { title, description: c.description },
  };
}

export function CategoryPage({ slug }: { slug: CategorySlug }) {
  const c = getCategory(slug);
  const products = productsIn(slug);
  return (
    <div className="mx-auto max-w-[90rem] px-4 pt-8 md:px-8">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: c.heading,
          description: c.description,
          url: absoluteUrl(`/${c.slug}`),
          mainEntity: {
            "@type": "ItemList",
            itemListElement: products.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: absoluteUrl(`/products/${p.handle}`),
              name: productTitle(p),
            })),
          },
        }}
      />
      <Breadcrumbs items={[{ name: c.name, href: `/${c.slug}` }]} />
      <header className="relative mb-12 mt-6 border-b border-line pb-10">
        <h1 className="font-display text-[clamp(4.5rem,17vw,15rem)] uppercase leading-[0.8]">
          {c.heading.split(" ")[0]}
          <span className="block text-outline">{c.heading.split(" ").slice(1).join(" ")}</span>
        </h1>
        <Sticker rotate={-8} className="absolute right-0 top-[8%] text-[clamp(1.75rem,6vw,5rem)]">
          Side {c.side}
        </Sticker>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
          <p className="max-w-lg text-haze">{c.intro}</p>
          <Sticker tone="bruise" rotate={4} className="text-xl">
            {products.length} styles
          </Sticker>
        </div>
      </header>
      <ProductGrid products={products} priorityCount={2} />
    </div>
  );
}
