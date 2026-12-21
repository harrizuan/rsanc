import type { Metadata } from "next";
import { getCategory, productTitle, productsIn, type CategorySlug } from "@/lib/catalog";
import { absoluteUrl } from "@/lib/site";
import { Breadcrumbs } from "./breadcrumbs";
import { JsonLd } from "./json-ld";
import { ProductGrid } from "./product-card";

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
    <div className="mx-auto max-w-7xl px-5 pt-8 md:px-8">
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
      <header className="mb-10 mt-8 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-8">
        <div>
          <h1 className="font-display text-6xl uppercase leading-none md:text-8xl">{c.heading}</h1>
          <p className="mt-4 max-w-lg text-haze">{c.intro}</p>
        </div>
        <p className="text-sm text-haze">{products.length} styles</p>
      </header>
      <ProductGrid products={products} priorityCount={2} />
    </div>
  );
}
