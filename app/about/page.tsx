import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { Breadcrumbs } from "../components/breadcrumbs";
import { DeadzStack } from "../components/deadz";
import { InstagramIcon } from "../components/icons";
import { Vinyl } from "../components/record";

const title = "About RSANC DEADZ, Streetwear from Malaysia";
const description =
  "RSANC DEADZ is a Malaysian streetwear label making embroidered trucker caps and oversized graphic tees in small drops.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: { title, description, url: "/about" },
  twitter: { title, description },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[90rem] px-4 pt-8 md:px-8">
      <Breadcrumbs items={[{ name: "About", href: "/about" }]} />
      <div className="mt-8 grid items-start gap-12 lg:grid-cols-2">
        <div>
          <h1 className="font-display text-[clamp(4rem,10vw,9rem)] uppercase leading-[0.82]">
            About <span className="block text-outline">RSANC DEADZ</span>
          </h1>
          <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-haze">
            <p>
              RSANC DEADZ is a streetwear label from Malaysia. We make trucker caps and oversized tees and release them
              in small drops.
            </p>
            <p>
              SS1 is the current drop: a trucker cap with three embroidered patches, and a heavyweight oversized tee
              with the DEADZ and Made in RSANC prints on the back. Both come in black and white, and every piece is
              RM 120.
            </p>
            <p>
              There&apos;s no checkout on this site. You order with us directly on WhatsApp, so a real person confirms
              your size, payment and delivery.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/shop"
              className="inline-flex h-14 items-center bg-neon px-8 font-display text-xl uppercase tracking-wider text-ink shadow-[6px_6px_0_var(--color-bruise)] transition-transform hover:-translate-y-1"
            >
              Shop the SS1 drop
            </Link>
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 items-center gap-3 border-2 border-bone px-8 font-display text-xl uppercase tracking-wider transition-colors hover:border-neon hover:text-neon"
            >
              <InstagramIcon /> {SITE.instagramHandle}
            </a>
          </div>
        </div>
        <div className="relative mt-[12%] lg:mr-[6%]" style={{ transform: "rotate(2deg)" }}>
          <div aria-hidden="true" className="absolute inset-x-[4%] -top-[16%]">
            <Vinyl platter="any" colour="#2747d6" />
          </div>
          <div className="relative aspect-square overflow-hidden bg-neon text-ink">
            <DeadzStack live className="absolute inset-[6%] !w-[88%]" />
            <span className="sleeve-wear absolute inset-0" />
          </div>
          <div className="absolute -bottom-20 left-0 w-[38%] bg-ink p-4 ring-2 ring-neon" style={{ transform: "rotate(-7deg)" }}>
            <Image src="/images/logo-neon.png" alt="RSANC DEADZ neon logo" width={496} height={282} sizes="25vw" className="h-auto w-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
