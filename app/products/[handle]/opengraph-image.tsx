import { notFound } from "next/navigation";
import { PRODUCTS, formatPrice, getCategory, getProduct } from "@/lib/catalog";
import { OG_SIZE, productCard } from "@/lib/og";

export const alt = "RSANC DEADZ product on its record sleeve";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ handle: p.handle }));
}

export default async function OpengraphImage({ params }: { params: Promise<{ handle: string }> }) {
  const p = getProduct((await params).handle);
  if (!p) notFound();
  return productCard({
    name: p.name,
    colour: p.colour,
    kind: getCategory(p.category).noun,
    price: formatPrice(p.price),
    photo: p.images[0].src.replace("/images/", ""),
    sleeve: p.sleeve,
    vinyl: p.vinyl,
  });
}
