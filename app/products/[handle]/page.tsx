import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  PRODUCTS,
  colourways,
  formatPrice,
  getCategory,
  getProduct,
  pairsWith,
  productTitle,
} from "@/lib/catalog";
import { BEATS } from "@/lib/beats";
import { SITE, absoluteUrl } from "@/lib/site";
import { Breadcrumbs } from "../../components/breadcrumbs";
import { JsonLd } from "../../components/json-ld";
import { ProductGrid } from "../../components/product-card";
import { BeatButton, SleeveVinyl } from "../../components/record";
import { SleeveArt } from "../../components/sleeve";
import { CrossTape, Sticker } from "../../components/zine";
import { BuyPanel } from "./buy-panel";
import { Gallery } from "./gallery";

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ handle: p.handle }));
}

export async function generateMetadata({ params }: PageProps<"/products/[handle]">): Promise<Metadata> {
  const { handle } = await params;
  const p = getProduct(handle);
  if (!p) return {};
  // Leads with what people search for, then the product's own name.
  const kind = p.category === "t-shirts" ? "Oversized Tee" : "Trucker Cap";
  const title = `${p.colour} ${kind}: ${p.name} | ${formatPrice(p.price)}`;
  const pitch =
    p.category === "t-shirts"
      ? `${p.colour} oversized heavyweight tee with back print, sizes S to XL.`
      : `${p.colour} embroidered trucker cap with mesh back and snapback.`;
  const description = `${pitch} ${productTitle(p)} by Malaysian label ${SITE.name}, ${formatPrice(p.price)}. Order on WhatsApp.`;
  const url = `/products/${p.handle}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    // The share image comes from opengraph-image.tsx next to this file.
    openGraph: { type: "website", siteName: SITE.name, locale: SITE.locale, title, description, url },
    twitter: { card: "summary_large_image", title, description },
    other: {
      "product:price:amount": String(p.price),
      "product:price:currency": SITE.currency,
      "product:availability": p.inStock ? "in stock" : "out of stock",
      "product:brand": SITE.name,
    },
  };
}

export default async function ProductPage({ params }: PageProps<"/products/[handle]">) {
  const { handle } = await params;
  const product = getProduct(handle);
  if (!product) notFound();

  const category = getCategory(product.category);
  const url = absoluteUrl(`/products/${product.handle}`);
  const options = colourways(product);

  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    name: productTitle(product),
    description: product.summary,
    sku: product.handle,
    brand: { "@type": "Brand", name: SITE.name },
    color: product.colour,
    category: category.name,
    material: product.category === "t-shirts" ? "Cotton" : undefined,
    image: product.images.map((img) => absoluteUrl(img.src)),
    url,
    offers: {
      "@type": "Offer",
      url,
      price: product.price.toFixed(2),
      priceCurrency: SITE.currency,
      availability: product.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@id": absoluteUrl("/#store") },
      areaServed: "MY",
    },
  };

  return (
    <div className="mx-auto max-w-[90rem] px-4 pt-8 md:px-8">
      <JsonLd data={productLd} />
      <Breadcrumbs
        items={[
          { name: category.name, href: `/${category.slug}` },
          { name: productTitle(product), href: `/products/${product.handle}` },
        ]}
      />

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-14">
        <div className="group relative pt-[9%]">
          <Gallery
            images={product.images}
            art={<SleeveArt product={product} />}
            vinyl={<SleeveVinyl track={product.handle} colour={product.vinyl} />}
          />
        </div>

        <div className="lg:sticky lg:top-36 lg:self-start">
          <Link href={`/${category.slug}`} className="font-display text-base uppercase tracking-widest text-haze hover:text-neon">
            {product.drop} side {category.side} / {category.name}
          </Link>
          <h1 className="mt-2 font-display text-6xl uppercase leading-[0.88] md:text-7xl">
            {product.name}
            <span
              className="mt-1 block w-fit font-scrawl text-5xl normal-case leading-tight text-neon md:text-6xl"
              style={{ transform: "rotate(-4deg)" }}
            >
              {product.colour.toLowerCase()}
            </span>
          </h1>
          <Sticker tone="paper" rotate={-5} className="mt-6 text-4xl">
            {formatPrice(product.price)}
          </Sticker>
          <div className="mt-8 flex items-center gap-4 bg-stage p-3">
            <BeatButton track={product.handle} name={productTitle(product)} className="size-14 shrink-0 !bg-neon !text-ink" />
            <p className="font-display text-xl uppercase leading-tight tracking-wide">
              Hear this one
              <span className="block font-sans text-sm normal-case tracking-normal text-haze">
                {BEATS[product.handle].bpm} BPM, made for the {product.colour.toLowerCase()} {category.noun}
              </span>
            </p>
          </div>
          <p className="mt-6 leading-relaxed text-haze">{product.summary}</p>

          {options.length > 1 && (
            <fieldset className="mt-8">
              <legend className="mb-3 font-display text-base uppercase tracking-widest text-haze">
                Colour: <span className="text-bone">{product.colour}</span>
              </legend>
              <div className="flex gap-3">
                {options.map((o) => {
                  const current = o.handle === product.handle;
                  return (
                    <Link
                      key={o.handle}
                      href={`/products/${o.handle}`}
                      aria-current={current ? "page" : undefined}
                      aria-label={`${o.colour}${current ? " (selected)" : ""}`}
                      className={`flex h-12 items-center gap-3 border-2 px-4 font-display text-lg uppercase tracking-wider transition-colors ${
                        current ? "border-neon text-bone" : "border-line text-haze hover:border-bone hover:text-bone"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`size-4 rounded-full border border-bone/40 ${o.colour === "Black" ? "bg-ink" : "bg-bone"}`}
                      />
                      {o.colour}
                    </Link>
                  );
                })}
              </div>
            </fieldset>
          )}

          <BuyPanel
            sizes={product.sizes}
            defaultSize={product.defaultSize}
            inStock={product.inStock}
            messageParts={{
              colour: product.colour.toLowerCase(),
              noun: category.noun,
              drop: product.drop,
              price: formatPrice(product.price),
              url,
            }}
            stickyLabel={`${productTitle(product)}, ${formatPrice(product.price)}`}
          />

          <div className="mt-10 border-t border-line pt-6">
            <h2 className="font-display text-xl uppercase tracking-wider">Details</h2>
            <ul className="mt-3 space-y-2 text-haze">
              {product.details.map((d) => (
                <li key={d} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 bg-neon" />
                  {d}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 border-t border-line pt-6 text-sm leading-relaxed text-haze">
            <h2 className="font-display text-xl uppercase tracking-wider text-bone">How to cop</h2>
            <p className="mt-3">
              Tapping the button opens WhatsApp with your order written out. We confirm stock, payment and delivery to
              your address in the chat. Nothing is charged on this website.{" "}
              <Link href="/faq" className="text-bone underline underline-offset-4 hover:text-neon">
                Read the FAQ
              </Link>
            </p>
          </div>
        </div>
      </div>

      <div className="-mx-4 mt-16 md:-mx-8">
        <CrossTape a={["Complete the fit", "Deadz?", "SS1"]} b={["Made in RSANC", "RM 120", "Cop on WhatsApp"]} />
      </div>
      <section aria-labelledby="pairs">
        <h2 id="pairs" className="mb-4 font-display text-6xl uppercase leading-none md:text-8xl">
          Complete <span className="text-outline">the fit</span>
        </h2>
        <ProductGrid products={pairsWith(product)} />
      </section>
    </div>
  );
}
