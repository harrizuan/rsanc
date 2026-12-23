/**
 * The single source of truth for every product and category.
 * Add a product here and it appears on the home page, its category page,
 * the shop page, the sitemap and gets its own /products/<handle> page.
 */

export type CategorySlug = "headwear" | "t-shirts";

export type Category = {
  slug: CategorySlug;
  name: string;
  /** Used as the page <h1> and in titles. */
  heading: string;
  /** Meta description for the category page. */
  description: string;
  /** Short line shown under the heading. */
  intro: string;
  /** Singular noun used in WhatsApp messages. */
  noun: string;
  /** The drop is laid out like a record. */
  side: "A" | "B";
};

export type ProductImage = { src: string; alt: string };

export type Product = {
  handle: string;
  /** Products sharing a style are the same garment in different colours. */
  style: string;
  name: string;
  colour: "Black" | "White";
  category: CategorySlug;
  drop: string;
  price: number;
  sizes: string[];
  defaultSize: string;
  summary: string;
  details: string[];
  images: ProductImage[];
  /** Record sleeve colour. Its beat lives in lib/beats.ts under the same handle. */
  sleeve: string;
  /** Colour of the record inside it. */
  vinyl: string;
  inStock: boolean;
};

export const CATEGORIES: Category[] = [
  {
    slug: "headwear",
    name: "Headwear",
    heading: "Trucker caps",
    description:
      "RSANC DEADZ trucker caps made in Malaysia. Embroidered patches, structured front panel, mesh back and snapback closure. RM 120, order on WhatsApp.",
    intro: "Embroidered trucker caps with a mesh back and a snapback that fits most heads.",
    noun: "trucker cap",
    side: "A",
  },
  {
    slug: "t-shirts",
    name: "T-shirts",
    heading: "Oversized tees",
    description:
      "RSANC DEADZ oversized graphic tees from Malaysia. Heavyweight cotton, dropped shoulders, back prints. Sizes S to XL, RM 120, order on WhatsApp.",
    intro: "Heavyweight oversized tees with the print on the back. Sizes S to XL.",
    noun: "tee",
    side: "B",
  },
];

const CAP_DETAILS = [
  "Structured front panel with embroidered patches",
  "Breathable mesh back",
  "Adjustable snapback closure",
  "One size fits most",
];

const TEE_DETAILS = [
  "Heavyweight cotton",
  "Oversized fit with dropped shoulders",
  "Graphic print on the back",
  "Available in S, M, L and XL",
];

export const PRODUCTS: Product[] = [
  {
    handle: "r-sanc-trucker-cap-ss1-black",
    style: "trucker-cap-ss1",
    name: "R Sanc Trucker Cap SS1",
    colour: "Black",
    category: "headwear",
    drop: "SS1",
    price: 120,
    sizes: ["One size"],
    defaultSize: "One size",
    summary:
      "The SS1 trucker in black: a structured front panel carrying three embroidered cobalt patches, a breathable mesh back and a snapback closure.",
    details: CAP_DETAILS,
    images: [
      { src: "/images/cap-front.png", alt: "Black R Sanc trucker cap, front view showing three blue embroidered patches" },
      { src: "/images/cap-angle.png", alt: "Black R Sanc trucker cap, three-quarter angle view" },
      { src: "/images/cap-side.png", alt: "Black R Sanc trucker cap, side view showing the mesh back" },
    ],
    sleeve: "#ece4d2",
    vinyl: "#ff3fd2",
    inStock: true,
  },
  {
    handle: "r-sanc-trucker-cap-ss1-white",
    style: "trucker-cap-ss1",
    name: "R Sanc Trucker Cap SS1",
    colour: "White",
    category: "headwear",
    drop: "SS1",
    price: 120,
    sizes: ["One size"],
    defaultSize: "One size",
    summary:
      "The SS1 trucker in white: a structured front panel carrying three grey embroidered patches over a grey brim, a breathable mesh back and a snapback closure.",
    details: CAP_DETAILS,
    images: [
      { src: "/images/cap-white-front.png", alt: "White R Sanc trucker cap, front view with embroidered patches" },
      { src: "/images/cap-white-angle.png", alt: "White R Sanc trucker cap, three-quarter angle view" },
      { src: "/images/cap-white-back.png", alt: "White R Sanc trucker cap, back view showing the snapback" },
    ],
    sleeve: "#2747d6",
    vinyl: "#ece4d2",
    inStock: true,
  },
  {
    handle: "r-sanc-tshirt-ss1-black",
    style: "tshirt-ss1",
    name: "R Sanc T-Shirt SS1",
    colour: "Black",
    category: "t-shirts",
    drop: "SS1",
    price: 120,
    sizes: ["S", "M", "L", "XL"],
    defaultSize: "M",
    summary:
      "The SS1 tee in black: heavyweight cotton cut oversized with dropped shoulders, carrying the DEADZ and Made in RSANC prints on the back.",
    details: TEE_DETAILS,
    images: [
      { src: "/images/tshirt-black-made.png", alt: "Black R Sanc oversized tee, back with the Made in RSANC print" },
      { src: "/images/tshirt-black-deadz.png", alt: "Black R Sanc oversized tee, back with the purple DEADZ DEADZ DEADZ print" },
    ],
    sleeve: "#ff3fd2",
    vinyl: "#7a1fd1",
    inStock: true,
  },
  {
    handle: "r-sanc-tshirt-ss1-white",
    style: "tshirt-ss1",
    name: "R Sanc T-Shirt SS1",
    colour: "White",
    category: "t-shirts",
    drop: "SS1",
    price: 120,
    sizes: ["S", "M", "L", "XL"],
    defaultSize: "M",
    summary:
      "The SS1 tee in white: heavyweight cotton cut oversized with dropped shoulders, carrying the DEADZ and Made in RSANC prints on the back.",
    details: TEE_DETAILS,
    images: [
      { src: "/images/tshirt-white-made.png", alt: "White R Sanc oversized tee, back with the Made in RSANC print" },
      { src: "/images/tshirt-white-deadz.png", alt: "White R Sanc oversized tee, back with the DEADZ print" },
    ],
    sleeve: "#7a1fd1",
    vinyl: "#b9f27c",
    inStock: true,
  },
];

export function formatPrice(amount: number) {
  return `RM ${amount}`;
}

export function getProduct(handle: string) {
  return PRODUCTS.find((p) => p.handle === handle);
}

export function getCategory(slug: CategorySlug) {
  const category = CATEGORIES.find((c) => c.slug === slug);
  if (!category) throw new Error(`Unknown category: ${slug}`);
  return category;
}

export function productsIn(slug: CategorySlug) {
  return PRODUCTS.filter((p) => p.category === slug);
}

/** Same garment, other colours. */
export function colourways(product: Product) {
  return PRODUCTS.filter((p) => p.style === product.style);
}

/** Other garments to pair with this one, other categories first. */
export function pairsWith(product: Product, limit = 4) {
  const others = PRODUCTS.filter((p) => p.style !== product.style);
  return others
    .sort((a, b) => Number(a.category === product.category) - Number(b.category === product.category))
    .slice(0, limit);
}

export function productTitle(p: Product) {
  return `${p.name} in ${p.colour}`;
}
