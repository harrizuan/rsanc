import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { Breadcrumbs } from "../components/breadcrumbs";
import { InstagramIcon } from "../components/icons";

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
    <div className="mx-auto max-w-7xl px-5 pt-8 md:px-8">
      <Breadcrumbs items={[{ name: "About", href: "/about" }]} />
      <div className="mt-8 grid items-start gap-12 lg:grid-cols-2">
        <div>
          <h1 className="font-display text-6xl uppercase leading-[0.9] md:text-8xl">About RSANC DEADZ</h1>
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
              className="inline-flex h-14 items-center bg-neon px-8 font-medium text-ink transition-colors hover:bg-bone"
            >
              Shop the SS1 drop
            </Link>
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 items-center gap-3 border border-bone/30 px-8 font-medium transition-colors hover:border-bone"
            >
              <InstagramIcon /> {SITE.instagramHandle}
            </a>
          </div>
        </div>
        <div className="grain relative aspect-square overflow-hidden bg-stage">
          <Image
            src="/images/logo.png"
            alt="RSANC DEADZ neon logo"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-contain p-[6%] mix-blend-screen"
          />
        </div>
      </div>
    </div>
  );
}
