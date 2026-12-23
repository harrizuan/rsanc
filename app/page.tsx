import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CATEGORIES, PRODUCTS, formatPrice, productTitle, productsIn } from "@/lib/catalog";
import { SITE, absoluteUrl, whatsappLink } from "@/lib/site";
import { CategoryReveal } from "./components/category-reveal";
import { DeadzStack } from "./components/deadz";
import { DrumPads } from "./components/drum-pads";
import { InstagramIcon, WhatsAppIcon } from "./components/icons";
import { JsonLd } from "./components/json-ld";
import { ProductGrid } from "./components/product-card";
import { Scramble } from "./components/scramble";
import { Turntable } from "./components/record";
import { Sticker, Tape } from "./components/zine";

export const metadata: Metadata = {
  title: { absolute: `${SITE.name} | Streetwear from Malaysia, Trucker Caps & Oversized Tees` },
  alternates: { canonical: "/" },
};

const CATEGORY_IMAGE: Record<string, string> = {
  headwear: "/images/cap-front.png",
  "t-shirts": "/images/tshirt-black-deadz.png",
};

const COP_STEPS = ["Pick ur piece + size", "Tap “Order on WhatsApp”", "We confirm stock, payment & delivery in the chat"];

const WALL = ["scream", "deadz", "logo", "scream-blue", "logo", "deadz-paper", "scream-blue", "deadz", "scream", "logo", "logo", "deadz-paper", "scream", "deadz", "scream-blue"] as const;

function Poster({ kind, hideOnMobile }: { kind: (typeof WALL)[number]; hideOnMobile: boolean }) {
  const base = `relative aspect-[3/4] overflow-hidden shadow-[0_0_0_1px_rgb(0_0_0/0.5)] ${hideOnMobile ? "hidden md:block" : ""}`;
  if (kind === "logo")
    return (
      <div className={`${base} grid place-items-center bg-ink`}>
        <Image src="/images/logo-neon.png" alt="" width={496} height={282} sizes="33vw" className="h-auto w-[92%]" />
      </div>
    );
  if (kind === "deadz" || kind === "deadz-paper")
    return (
      <div className={`${base} flex flex-col justify-between p-[7%] ${kind === "deadz" ? "bg-neon text-ink" : "bg-paper text-bruise"}`}>
        <DeadzStack />
        <p className="font-display text-[clamp(1.5rem,6vw,5.5rem)] uppercase leading-none">SS1 out</p>
      </div>
    );
  return (
    <div className={`${base} ${kind === "scream" ? "bg-bone" : "bg-cobalt"}`}>
      <Image src="/images/halftone-eye.png" alt="" fill sizes="60vw" className="object-cover object-[62%_50%]" />
    </div>
  );
}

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

      {/* ── HERO: an album cover with the record half out of it ── */}
      <section className="relative isolate overflow-hidden bg-neon text-ink">
        <Image
          src="/images/halftone-eye.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover object-[50%_40%] opacity-[0.16]"
        />
        <div className="mx-auto grid max-w-[100rem] items-center lg:min-h-[calc(100svh-7.75rem)] lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1fr)]">
          <div className="relative -mr-[14%] ml-[4%] mt-5 lg:order-2 lg:mx-auto lg:my-6 lg:w-[min(94%,82svh)]">
            <Turntable />
          </div>
          <div className="relative z-10 -mt-[16%] px-4 pb-10 lg:order-1 lg:mt-0 lg:py-10 lg:pl-8 lg:pr-0">
            <DeadzStack live className="deadz-slap max-w-[21rem] lg:max-w-[min(38rem,50svh)]" />
            <h1 className="mt-6 max-w-lg font-display text-[1.65rem] uppercase leading-[1.05] md:text-4xl">
              RSANC DEADZ: streetwear from Malaysia. Trucker caps &amp; oversized tees, {formatPrice(120)} each.
            </h1>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/shop"
                data-cursor="go"
                className="inline-flex h-16 items-center justify-center bg-ink px-10 font-display text-2xl uppercase tracking-wider text-bone shadow-[6px_6px_0_var(--color-bruise)] transition-transform hover:-translate-y-1 hover:-rotate-2"
              >
                <Scramble text="Shop SS1" />
              </Link>
              <a
                href={whatsappLink("Hey bro, I want to order from RSANC.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-16 items-center justify-center gap-3 border-[3px] border-ink px-8 font-display text-xl uppercase tracking-wider transition-colors hover:bg-ink hover:text-neon"
              >
                <WhatsAppIcon /> Chat to order
              </a>
            </div>
          </div>
        </div>
        <Sticker rotate={9} className="absolute right-3 top-4 text-base md:text-2xl lg:bottom-6 lg:right-6 lg:top-auto lg:text-3xl">
          Drag to scratch
        </Sticker>
      </section>

      {/* ── THE DROP ── */}
      <section aria-labelledby="drop" className="mx-auto max-w-[90rem] px-4 pt-20 md:px-8 md:pt-28">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-6">
          <h2 id="drop" className="font-display text-[clamp(4.5rem,15vw,13rem)] uppercase leading-[0.8]">
            SS1 <span className="text-outline">is out</span>
            <span className="sr-only">: trucker caps and oversized tees</span>
          </h2>
          <div className="max-w-xs pb-1">
            <p className="text-lg text-haze">Four pieces, four beats. Press play on a sleeve to hear it.</p>
            <Link
              href="/shop"
              className="mt-3 inline-block font-display text-lg uppercase tracking-widest underline decoration-neon decoration-2 underline-offset-8 hover:text-neon"
            >
              Shop all
            </Link>
          </div>
        </div>
        <ProductGrid products={PRODUCTS} />
      </section>

      {/* ── PADS ── */}
      <section aria-labelledby="pads" className="mt-24 overflow-hidden bg-bruise py-16 md:mt-32 md:py-24">
        <div className="mx-auto grid max-w-[90rem] items-center gap-12 px-4 md:px-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <DeadzStack live tones={["text-bone", "text-neon", "text-ink"]} className="[--punch:0.09]" />
          </div>
          <div>
            <h2 id="pads" className="font-display text-6xl uppercase leading-[0.85] md:text-8xl">
              Make your own
            </h2>
            <p className="mb-8 mt-4 max-w-md text-lg">
              Start a beat, then play over it. Tap the pads
              <span className="hidden [@media(pointer:fine)]:inline">, or use the keys printed on them</span>.
            </p>
            <DrumPads />
          </div>
        </div>
      </section>

      {/* ── POSTER WALL: gig posters pasted edge to edge ── */}
      <section aria-labelledby="wall" className="relative overflow-hidden">
        <div aria-hidden="true" className="-mx-[4%] grid grid-cols-2 md:grid-cols-5" style={{ transform: "rotate(-1.5deg) scale(1.04)" }}>
          {WALL.map((kind, i) => (
            <Poster key={i} kind={kind} hideOnMobile={i >= 6} />
          ))}
        </div>
        <div className="absolute inset-0 grid place-items-center p-4">
          <div className="sticker relative w-full max-w-md px-6 pb-8 pt-10 !shadow-[10px_12px_0_#000] md:px-9" style={{ transform: "rotate(2.5deg)" }}>
            <Tape className="-top-3 left-6" rotate={-12} />
            <Tape className="-top-3 right-6" rotate={10} />
            <h2 id="wall" className="font-display text-6xl uppercase leading-[0.85] md:text-8xl">
              How to cop
            </h2>
            <ol className="mt-6 space-y-3">
              {COP_STEPS.map((step, i) => (
                <li key={step} className="flex gap-3 font-scrawl text-2xl leading-snug md:text-3xl">
                  <span className="text-neon-deep">{i + 1}.</span>
                  {step}
                </li>
              ))}
            </ol>
            <a
              href={whatsappLink("Hey bro, I want to order from RSANC.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex h-14 items-center gap-2 bg-ink px-6 font-display text-xl uppercase tracking-wider text-paper hover:bg-neon-deep"
            >
              <WhatsAppIcon className="size-5" /> {SITE.whatsappDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ── */}
      <section aria-labelledby="categories" className="mx-auto max-w-[90rem] px-4 pt-24 md:px-8">
        <h2 id="categories" className="mb-6 font-display text-3xl uppercase tracking-wide text-neon md:text-5xl">
          Dig the crates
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
