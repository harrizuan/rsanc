import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CATEGORIES, PRODUCTS, formatPrice, productTitle, productsIn } from "@/lib/catalog";
import { SITE, absoluteUrl, whatsappLink } from "@/lib/site";
import { CategoryReveal } from "./components/category-reveal";
import { InstagramIcon, WhatsAppIcon } from "./components/icons";
import { JsonLd } from "./components/json-ld";
import { ProductGrid } from "./components/product-card";
import { Scramble } from "./components/scramble";
import { ScrollSlide } from "./components/scroll-slide";
import { CrossTape, Sticker, Tape } from "./components/zine";

export const metadata: Metadata = {
  title: { absolute: `${SITE.name} | Streetwear from Malaysia, Trucker Caps & Oversized Tees` },
  alternates: { canonical: "/" },
};

const CATEGORY_IMAGE: Record<string, string> = {
  headwear: "/images/cap-front.png",
  "t-shirts": "/images/tshirt-black-deadz.png",
};

const COP_STEPS = ["Pick ur piece + size", "Tap “Order on WhatsApp”", "We confirm stock, payment & delivery in the chat"];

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

      {/* ── HERO: a neon sign on a wall plastered with stickers ── */}
      <section className="relative isolate flex min-h-[calc(100svh-6rem)] flex-col overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,#000_70%,transparent)]">
          <div className="absolute left-1/2 top-[42%] size-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon-deep/35 blur-[150px]" />
          <div className="absolute inset-x-0 top-[6%] flex flex-col gap-2 opacity-60">
            <ScrollSlide distance={40}>
              <p className="whitespace-nowrap font-display text-[24vw] uppercase leading-[0.8] text-outline">RSANC DEADZ RSANC DEADZ</p>
            </ScrollSlide>
            <ScrollSlide distance={40} direction={-1}>
              <p className="whitespace-nowrap font-display text-[24vw] uppercase leading-[0.8] text-outline-neon opacity-50">
                DEADZ? DEADZ? DEADZ? DEADZ?
              </p>
            </ScrollSlide>
          </div>
        </div>

        <div className="relative mx-auto flex w-full max-w-[90rem] flex-1 items-center justify-center px-4 pt-10 md:px-8">
          <div className="relative w-full max-w-[56rem]">
            <Image
              src="/images/logo-neon.png"
              alt="RSANC DEADZ neon logo: two hand-drawn faces in caps, one with a crown"
              width={496}
              height={282}
              priority
              sizes="(min-width: 1024px) 56rem, 95vw"
              className="neon h-auto w-full"
            />
            <p
              aria-hidden="true"
              className="absolute -bottom-6 right-[4%] font-scrawl text-[clamp(3.5rem,11vw,9rem)] leading-none text-bruise [text-shadow:4px_4px_0_#000]"
              style={{ transform: "rotate(-9deg)" }}
            >
              deadz?
            </p>
            <Sticker tone="neon" rotate={-10} className="absolute -left-1 top-[4%] text-xl md:-left-6 md:text-4xl">
              SS1 out now
            </Sticker>
            <Sticker rotate={7} className="absolute -top-4 right-[8%] text-base md:text-2xl">
              Made in RSANC
            </Sticker>
            <Sticker tone="bruise" rotate={-4} className="absolute bottom-[18%] left-[2%] hidden text-2xl md:inline-block">
              {formatPrice(120)}
            </Sticker>
          </div>
        </div>

        <div className="relative mx-auto flex w-full max-w-[90rem] flex-col gap-6 px-4 pb-10 pt-14 md:flex-row md:items-end md:justify-between md:px-8">
          <h1 className="max-w-md font-display text-2xl uppercase leading-tight tracking-wide md:text-3xl">
            RSANC DEADZ: streetwear from Malaysia. Trucker caps &amp; oversized tees, {formatPrice(120)} each.
          </h1>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/shop"
              data-cursor="go"
              className="inline-flex h-16 items-center justify-center bg-neon px-10 font-display text-2xl uppercase tracking-wider text-ink shadow-[6px_6px_0_var(--color-bruise)] transition-transform hover:-translate-y-1 hover:-rotate-2"
            >
              <Scramble text="Shop SS1" />
            </Link>
            <a
              href={whatsappLink("Hey bro, I want to order from RSANC.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-16 items-center justify-center gap-3 border-2 border-bone px-8 font-display text-xl uppercase tracking-wider transition-colors hover:border-neon hover:text-neon"
            >
              <WhatsAppIcon /> Chat to order
            </a>
          </div>
        </div>
      </section>

      <CrossTape
        a={["SS1 out now", "Deadz?", "RM 120", "Cop on WhatsApp"]}
        b={["Made in RSANC", "Trucker caps", "Oversized tees", "Malaysia"]}
      />

      {/* ── THE DROP ── */}
      <section aria-labelledby="drop" className="mx-auto max-w-[90rem] px-4 pt-8 md:px-8">
        <div className="relative mb-10">
          <h2 id="drop" className="font-display text-[clamp(7rem,30vw,22rem)] uppercase leading-[0.78] text-outline">
            SS1
            <span className="sr-only"> drop: trucker caps and oversized tees</span>
          </h2>
          <p
            aria-hidden="true"
            className="absolute bottom-[8%] left-[38%] font-scrawl text-[clamp(2.5rem,8vw,6rem)] leading-none text-neon"
            style={{ transform: "rotate(-8deg)" }}
          >
            out now
          </p>
          <Link
            href="/shop"
            className="absolute bottom-2 right-0 font-display text-lg uppercase tracking-widest underline decoration-neon decoration-2 underline-offset-8 hover:text-neon"
          >
            Shop all
          </Link>
        </div>
        <ProductGrid products={PRODUCTS} priorityCount={2} />
      </section>

      {/* ── POSTER WALL ── */}
      <section aria-labelledby="wall" className="relative mt-28 overflow-hidden py-16">
        <h2 id="wall" className="sr-only">
          The SS1 prints and how to order
        </h2>
        <div className="mx-auto grid max-w-[90rem] items-start gap-10 px-6 md:grid-cols-3 md:gap-8 md:px-8">
          <figure className="relative mx-auto w-full max-w-sm bg-ink p-3 shadow-[8px_10px_0_rgb(0_0_0/0.6)] ring-1 ring-line" style={{ transform: "rotate(-4deg)" }}>
            <Tape className="-top-3 left-1/2 -translate-x-1/2" rotate={-3} />
            <Image
              src="/images/print-deadz.png"
              alt="The DEADZ DEADZ? DEADZ back print from the SS1 black tee, blown up"
              width={162}
              height={206}
              sizes="(min-width: 768px) 30vw, 90vw"
              className="xerox h-auto w-full"
            />
            <figcaption className="mt-3 font-display text-xl uppercase tracking-wide">Deadz print / SS1 black tee</figcaption>
          </figure>

          <div
            className="sticker relative mx-auto w-full max-w-sm px-6 pb-8 pt-10 md:mt-24"
            style={{ transform: "rotate(3deg)" }}
          >
            <Tape className="-top-3 left-6" rotate={-12} />
            <Tape className="-top-3 right-6" rotate={10} />
            <h3 className="font-display text-6xl uppercase leading-[0.9]">How to cop</h3>
            <ol className="mt-6 space-y-4">
              {COP_STEPS.map((step, i) => (
                <li key={step} className="flex gap-3 font-scrawl text-2xl leading-snug">
                  <span className="text-neon-deep">{i + 1}.</span>
                  {step}
                </li>
              ))}
            </ol>
            <p className="mt-6 border-t-2 border-dashed border-ink/40 pt-4 text-sm font-medium">
              No account. No checkout. Straight to us on WhatsApp.
            </p>
            <a
              href={whatsappLink("Hey bro, I want to order from RSANC.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex h-12 items-center gap-2 bg-ink px-5 font-display text-lg uppercase tracking-wider text-paper hover:bg-neon-deep"
            >
              <WhatsAppIcon className="size-4" /> {SITE.whatsappDisplay}
            </a>
          </div>

          <figure className="relative mx-auto w-full max-w-sm bg-bone p-3 shadow-[8px_10px_0_rgb(0_0_0/0.6)] md:mt-8" style={{ transform: "rotate(5deg)" }}>
            <Tape className="-top-3 right-8" rotate={14} />
            <Image
              src="/images/print-made-in.png"
              alt="The Made in RSANC screaming-eye back print from the SS1 tee, blown up"
              width={126}
              height={75}
              sizes="(min-width: 768px) 30vw, 90vw"
              className="xerox h-auto w-full"
            />
            <figcaption className="mt-3 font-display text-xl uppercase tracking-wide text-ink">Made in RSANC / SS1 tee</figcaption>
            <Sticker tone="neon" rotate={-12} className="absolute -bottom-5 -right-3 text-2xl">
              Back print
            </Sticker>
          </figure>
        </div>
      </section>

      {/* ── SCROLL TYPE ── */}
      <div aria-hidden="true" className="overflow-hidden py-10">
        <ScrollSlide distance={50}>
          <p className="whitespace-nowrap font-display text-[18vw] uppercase leading-[0.85] text-neon">
            Made in RSANC ✦ Made in RSANC ✦
          </p>
        </ScrollSlide>
        <ScrollSlide distance={50} direction={-1}>
          <p className="whitespace-nowrap font-display text-[18vw] uppercase leading-[0.85] text-outline">
            Deadz Deadz? Deadz Deadz Deadz?
          </p>
        </ScrollSlide>
      </div>

      {/* ── CATEGORIES ── */}
      <section aria-labelledby="categories" className="mx-auto max-w-[90rem] px-4 pt-16 md:px-8">
        <h2 id="categories" className="mb-6 font-scrawl text-5xl text-neon md:text-6xl" style={{ transform: "rotate(-3deg)" }}>
          pick ur poison
        </h2>
        <CategoryReveal
          rows={CATEGORIES.map((c) => ({
            href: `/${c.slug}`,
            name: c.name,
            note: `${productsIn(c.slug).length} styles. ${c.intro}`,
            image: CATEGORY_IMAGE[c.slug],
          }))}
        />
      </section>

      {/* ── BRAND ── */}
      <section aria-labelledby="brand" className="mx-auto max-w-[90rem] px-4 pt-28 md:px-8">
        <div className="grid items-end gap-10 md:grid-cols-[1.2fr_1fr]">
          <h2 id="brand" className="font-display text-[clamp(4rem,11vw,10rem)] uppercase leading-[0.82]">
            Not for <span className="text-outline">everybody.</span>
          </h2>
          <div className="max-w-md">
            <p className="text-lg leading-relaxed text-haze">
              RSANC DEADZ is a streetwear label from Malaysia. SS1 puts our graphics on embroidered trucker caps and
              heavyweight oversized tees, released in small drops.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 font-display text-lg uppercase tracking-wider">
              <Link href="/about" className="underline decoration-neon decoration-2 underline-offset-8 hover:text-neon">
                The story
              </Link>
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 underline decoration-neon decoration-2 underline-offset-8 hover:text-neon"
              >
                <InstagramIcon className="size-4" /> {SITE.instagramHandle}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
