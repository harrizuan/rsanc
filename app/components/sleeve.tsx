import Image from "next/image";
import type { Product } from "@/lib/catalog";
import { DeadzStack } from "./deadz";

/** Printed cover art behind a garment: the lettering for tees, the scream for caps. */
export function SleeveArt({ product }: { product: Product }) {
  return (
    <span aria-hidden="true" className="absolute inset-0 overflow-hidden" style={{ background: product.sleeve }}>
      {product.category === "t-shirts" ? (
        <DeadzStack className="absolute -left-[8%] -top-[6%] !w-[116%] text-ink opacity-25" />
      ) : (
        <Image src="/images/halftone-eye.png" alt="" fill sizes="50vw" className="object-cover object-[60%_50%] opacity-30" />
      )}
      <span className="sleeve-wear absolute inset-0" />
    </span>
  );
}
