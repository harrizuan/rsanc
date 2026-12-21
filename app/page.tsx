import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CATEGORIES, PRODUCTS, formatPrice, productTitle, productsIn } from "@/lib/catalog";
import { FAQS } from "@/lib/faq";
import { SITE, absoluteUrl, whatsappLink } from "@/lib/site";
import { FaqList } from "./components/faq-list";
import { InstagramIcon, WhatsAppIcon } from "./components/icons";
import { JsonLd } from "./components/json-ld";
import { ProductGrid } from "./components/product-card";

export const metadata: Metadata = {
  title: { absolute: `${SITE.name} | Streetwear from Malaysia, Trucker Caps & Oversized Tees` },
  alternates: { canonical: "/" },
};

const CATEGORY_IMAGE: Record<string, string> = {
  headwear: "/images/cap-white-angle.png",
  "t-shirts": "/images/tshirt-black-deadz.png",
};

const STEPS = [
  { title: "Pick your piece", body: "Choose a colour and size on the product page." },
  { title: "Tap Order on WhatsApp", body: "Your message is written for you, with the item, colour and size." },
  { title: "Confirm in the chat", body: "We confirm stock, payment and delivery to your address." },
];

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "RSANC DEADZ SS1 drop",
          itemListElement: PRODUCTS.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: absoluteUrl(`/products/${p.handle}`),
            name: productTitle(p),
          })),
        }}
      />

      {/* ── Hero: the DEADZ print, set as type, under the neon sign ── */}
      <section className="grain relative overflow-hidden border-b border-line">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/2 size-[44rem] -translate-y-1/2 rounded-full bg-neon-deep/30 blur-[140px]"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-14 pt-10 md:px-8 lg:grid-cols-[1.15fr_1fr] lg:pb-20 lg:pt-14">
          <div>
            <p aria-hidden="true" className="font-display text-[clamp(5.5rem,19vw,13.5rem)] uppercase leading-[0.9] tracking-tight">
              <span className="block">Deadz</span>
              <span className="text-outline block">Deadz?</span>
              <span className="block">Deadz</span>
            </p>
            <h1 className="mt-8 max-w-md text-xl font-medium leading-snug md:text-2xl">
              RSANC DEADZ is streetwear made in Malaysia. Trucker caps and oversized tees, {formatPrice(120)} each.
            </h1>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/shop"
                className="inline-flex h-14 items-center justify-center bg-neon px-8 font-medium text-ink transition-colors hover:bg-bone"
              >
                Shop the SS1 drop
              </Link>
              <a
                href={whatsappLink("Hey bro, I want to order from RSANC.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-14 items-center justify-center gap-3 border border-bone/30 px-8 font-medium transition-colors hover:border-bone"
              >
                <WhatsAppIcon /> Chat to order
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[34rem] lg:max-w-none">
            <Image
              src="/images/logo.png"
              alt="RSANC DEADZ neon logo: two hand-drawn faces in caps, one with a crown"
              width={500}
              height={500}
              priority
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="neon-on h-auto w-full mix-blend-screen"
            />
          </div>
        </div>
      </section>

      {/* ── The drop ── */}
      <section aria-labelledby="drop" className="mx-auto max-w-7xl px-5 pt-20 md:px-8">
        <div className="mb-8 flex items-end justify-between gap-6">
          <div>
            <h2 id="drop" className="font-display text-5xl uppercase md:text-6xl">
              The SS1 drop
            </h2>
            <p className="mt-2 text-haze">Two caps, two tees. Black and white.</p>
          </div>
          <Link href="/shop" className="shrink-0 pb-1 text-sm underline underline-offset-4 hover:text-neon">
            Shop all
          </Link>
        </div>
        <ProductGrid products={PRODUCTS} priorityCount={2} />
      </section>

      {/* ── Categories ── */}
      <section aria-labelledby="categories" className="mx-auto max-w-7xl px-5 pt-24 md:px-8">
        <h2 id="categories" className="sr-only">
          Shop by category
        </h2>
        <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
          {CATEGORIES.map((c) => {
            const count = productsIn(c.slug).length;
            return (
              <li key={c.slug}>
                <Link href={`/${c.slug}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden bg-stage transition-colors group-hover:bg-stage-hi">
                    <Image
                      src={CATEGORY_IMAGE[c.slug]}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-contain p-[9%] transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="mt-4 flex items-end justify-between gap-4">
                    <div>
                      <p className="font-display text-5xl uppercase leading-none group-hover:text-neon md:text-6xl">{c.name}</p>
                      <p className="mt-2 text-sm text-haze">{c.intro}</p>
                    </div>
                    <span className="shrink-0 pb-1 text-sm text-haze">{count} styles</span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* ── How ordering works ── */}
      <section aria-labelledby="how" className="mx-auto max-w-7xl px-5 pt-24 md:px-8">
        <div className="grid gap-10 border-y border-line py-14 lg:grid-cols-[1fr_2fr]">
          <div>
            <h2 id="how" className="font-display text-5xl uppercase md:text-6xl">
              How to order
            </h2>
            <p className="mt-3 max-w-xs text-haze">No account, no checkout form. You order straight with us on WhatsApp.</p>
          </div>
          <ol className="grid gap-8 sm:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <span className="font-display text-6xl text-neon">{i + 1}</span>
                <h3 className="mt-3 text-lg font-medium">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-haze">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Brand ── */}
      <section aria-labelledby="brand" className="mx-auto max-w-7xl px-5 pt-24 md:px-8">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="relative aspect-square overflow-hidden bg-stage">
            <Image
              src="/images/tshirt-white-made.png"
              alt="Made in RSANC back print on the white SS1 tee"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-contain p-[6%]"
            />
          </div>
          <div className="max-w-lg">
            <h2 id="brand" className="font-display text-6xl uppercase leading-[0.9] md:text-7xl">
              Made in RSANC
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-haze">
              RSANC DEADZ is a streetwear label from Malaysia. SS1 puts our graphics on embroidered trucker caps
              and heavyweight oversized tees, released in small drops.
            </p>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              <Link href="/about" className="underline underline-offset-4 hover:text-neon">
                Read the story
              </Link>
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 underline underline-offset-4 hover:text-neon"
              >
                <InstagramIcon className="size-4" /> {SITE.instagramHandle}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ preview ── */}
      <section aria-labelledby="faq" className="mx-auto max-w-3xl px-5 pt-24 md:px-8">
        <h2 id="faq" className="mb-6 font-display text-5xl uppercase md:text-6xl">
          Questions
        </h2>
        <FaqList faqs={FAQS.slice(0, 4)} withSchema={false} />
        <Link href="/faq" className="mt-6 inline-block text-sm underline underline-offset-4 hover:text-neon">
          All questions
        </Link>
      </section>
    </>
  );
}
