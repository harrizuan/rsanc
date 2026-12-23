import Image from "next/image";
import Link from "next/link";
import { formatPrice, productTitle, type Product } from "@/lib/catalog";
import { BeatButton, SleeveVinyl } from "./record";
import { SleeveArt } from "./sleeve";
import { Sticker } from "./zine";

type Props = {
  product: Product;
  /** Pass true for cards visible on first paint. */
  priority?: boolean;
  sizes?: string;
  /** Tilt alternates across a grid so the wall looks hand-pasted. */
  index?: number;
};

const TILTS = [-7, 5, -4, 8];

/** A product as a record: garment on the sleeve, its beat on the vinyl. */
export function ProductCard({ product, priority = false, sizes = "(min-width: 1024px) 25vw, 50vw", index = 0 }: Props) {
  const [main, alt] = product.images;
  const title = productTitle(product);
  return (
    <div className="group relative pt-[16%]">
      <div className="relative">
        <SleeveVinyl track={product.handle} colour={product.vinyl} />
        <Link href={`/products/${product.handle}`} className="card block" data-cursor="view">
          <div className="relative aspect-square">
            <SleeveArt product={product} />
            <Image
              src={main.src}
              alt={main.alt}
              fill
              priority={priority}
              sizes={sizes}
              className="card-main chroma object-contain p-[6%]"
            />
            {alt && <Image src={alt.src} alt="" fill sizes={sizes} className="card-alt chroma object-contain p-[6%]" />}
            <Sticker rotate={TILTS[index % TILTS.length]} className="absolute -right-1 top-3 text-lg md:text-2xl">
              {formatPrice(product.price)}
            </Sticker>
          </div>
          <h3 className="mt-4 pr-2 font-display text-lg uppercase leading-tight tracking-wide group-hover:text-neon md:text-2xl">
            {title}
          </h3>
          <p className="mt-1 text-sm text-haze">
            {product.sizes.length > 1 ? `${product.sizes[0]} to ${product.sizes.at(-1)}` : product.sizes[0]}
          </p>
        </Link>
        <div className="pointer-events-none absolute inset-x-0 top-0 aspect-square">
          <BeatButton track={product.handle} name={title} className="pointer-events-auto absolute bottom-2 left-2 size-12 md:bottom-3 md:left-3 md:size-14" />
        </div>
      </div>
    </div>
  );
}

export function ProductGrid({ products, priorityCount = 0 }: { products: Product[]; priorityCount?: number }) {
  return (
    <ul className={`grid grid-cols-2 gap-x-3 gap-y-10 md:gap-x-5 ${products.length > 2 ? "lg:grid-cols-4" : "md:gap-x-8"}`}>
      {products.map((p, i) => (
        <li key={p.handle}>
          <ProductCard product={p} priority={i < priorityCount} index={i} />
        </li>
      ))}
    </ul>
  );
}
