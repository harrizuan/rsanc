import Image from "next/image";
import Link from "next/link";
import { formatPrice, productTitle, type Product } from "@/lib/catalog";

type Props = {
  product: Product;
  /** Pass true for cards visible on first paint. */
  priority?: boolean;
  sizes?: string;
};

export function ProductCard({ product, priority = false, sizes = "(min-width: 1024px) 25vw, 50vw" }: Props) {
  const [main, alt] = product.images;
  return (
    <Link href={`/products/${product.handle}`} className="card group block">
      <div className="relative aspect-square overflow-hidden bg-stage transition-colors duration-300 group-hover:bg-stage-hi">
        <Image
          src={main.src}
          alt={main.alt}
          fill
          priority={priority}
          sizes={sizes}
          className="card-main object-contain p-[8%]"
        />
        {alt && (
          <Image
            src={alt.src}
            alt=""
            fill
            sizes={sizes}
            className="card-alt object-contain p-[8%]"
          />
        )}
        <span className="absolute left-3 top-3 bg-ink/70 px-2 py-1 text-xs text-bone">{product.drop}</span>
      </div>
      <div className="mt-3 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-[15px] font-medium leading-snug group-hover:text-neon">{productTitle(product)}</h3>
          <p className="mt-1 text-sm text-haze">
            {product.sizes.length > 1 ? `Sizes ${product.sizes[0]} to ${product.sizes.at(-1)}` : product.sizes[0]}
          </p>
        </div>
        <p className="shrink-0 text-[15px] font-medium">{formatPrice(product.price)}</p>
      </div>
    </Link>
  );
}

export function ProductGrid({ products, priorityCount = 0 }: { products: Product[]; priorityCount?: number }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
      {products.map((p, i) => (
        <li key={p.handle}>
          <ProductCard product={p} priority={i < priorityCount} />
        </li>
      ))}
    </ul>
  );
}
