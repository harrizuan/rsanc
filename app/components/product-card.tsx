import Image from "next/image";
import Link from "next/link";
import { formatPrice, productTitle, type Product } from "@/lib/catalog";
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

export function ProductCard({ product, priority = false, sizes = "(min-width: 1024px) 25vw, 50vw", index = 0 }: Props) {
  const [main, alt] = product.images;
  return (
    <Link href={`/products/${product.handle}`} className="card group block" data-cursor="view">
      <div className="relative aspect-[4/5] overflow-hidden bg-stage transition-colors duration-150 group-hover:bg-stage-hi">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-4 top-1/2 -translate-y-1/2 select-none font-display text-[9rem] uppercase leading-none text-transparent opacity-0 transition-opacity duration-150 [-webkit-text-stroke:1px_var(--color-line)] group-hover:opacity-100"
        >
          {product.colour}
        </span>
        <Image
          src={main.src}
          alt={main.alt}
          fill
          priority={priority}
          sizes={sizes}
          className="card-main chroma object-contain p-[9%]"
        />
        {alt && (
          <Image src={alt.src} alt="" fill sizes={sizes} className="card-alt chroma object-contain p-[9%]" />
        )}
        <Sticker rotate={TILTS[index % TILTS.length]} className="absolute right-3 top-3 text-lg md:text-xl" tone={index % 2 ? "paper" : "neon"}>
          {formatPrice(product.price)}
        </Sticker>
        <span className="absolute bottom-3 left-3 font-scrawl text-2xl text-neon opacity-0 transition-opacity duration-150 group-hover:opacity-100">
          cop it
        </span>
      </div>
      <div className="mt-3 flex items-start justify-between gap-3">
        <h3 className="font-display text-lg uppercase leading-tight tracking-wide group-hover:text-neon md:text-xl">
          {productTitle(product)}
        </h3>
        <span className="mt-1 shrink-0 text-xs uppercase tracking-widest text-haze">{product.drop}</span>
      </div>
      <p className="mt-1 text-xs uppercase tracking-widest text-haze">
        {product.sizes.length > 1 ? `${product.sizes[0]} to ${product.sizes.at(-1)}` : product.sizes[0]}
      </p>
    </Link>
  );
}

export function ProductGrid({ products, priorityCount = 0 }: { products: Product[]; priorityCount?: number }) {
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-10 md:gap-x-5 lg:grid-cols-4">
      {products.map((p, i) => (
        <li key={p.handle}>
          <ProductCard product={p} priority={i < priorityCount} index={i} />
        </li>
      ))}
    </ul>
  );
}
