import Image from "next/image";
import Link from "next/link";
import { CATEGORIES } from "@/lib/catalog";
import { SITE, whatsappLink } from "@/lib/site";
import { DropAlert } from "./drop-alert";
import { InstagramIcon, WhatsAppIcon } from "./icons";

export function Footer() {
  return (
    <footer className="mt-28">
      <DropAlert />

      <div className="mx-auto grid max-w-[90rem] gap-10 px-4 pb-6 pt-16 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:px-8">
        <div className="max-w-xs">
          <Image src="/images/logo-neon.png" alt="" width={496} height={282} sizes="160px" className="h-auto w-40" />
          <p className="mt-4 text-sm leading-relaxed text-haze">
            Streetwear from Malaysia. Trucker caps and oversized tees, made in small drops.
          </p>
        </div>

        <FooterList title="Shop">
          <FooterLink href="/shop">Shop all</FooterLink>
          {CATEGORIES.map((c) => (
            <FooterLink key={c.slug} href={`/${c.slug}`}>
              {c.name}
            </FooterLink>
          ))}
        </FooterList>

        <FooterList title="Help">
          <FooterLink href="/faq">How to order</FooterLink>
          <FooterLink href="/faq#delivery">Delivery &amp; payment</FooterLink>
          <FooterLink href="/faq#sizing">Sizing</FooterLink>
          <FooterLink href="/privacy">Privacy</FooterLink>
        </FooterList>

        <FooterList title="Talk to us">
          <li>
            <a
              href={whatsappLink("Hey bro, I have a question about RSANC.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-haze transition-colors hover:text-neon"
            >
              <WhatsAppIcon className="size-4" /> {SITE.whatsappDisplay}
            </a>
          </li>
          <li>
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-haze transition-colors hover:text-neon"
            >
              <InstagramIcon className="size-4" /> {SITE.instagramHandle}
            </a>
          </li>
          <FooterLink href="/about">About RSANC</FooterLink>
        </FooterList>
      </div>

      <p
        aria-hidden="true"
        className="select-none overflow-hidden whitespace-nowrap px-2 text-center font-display text-[33vw] uppercase leading-[0.78] tracking-tight text-outline"
      >
        RSANC
      </p>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[90rem] flex-wrap items-center justify-between gap-3 px-4 py-5 text-xs uppercase tracking-widest text-haze md:px-8">
          <p>© {new Date().getFullYear()} {SITE.name}. Made in Malaysia.</p>
          <p>Prices in Malaysian ringgit (RM)</p>
        </div>
      </div>
    </footer>
  );
}

function FooterList({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-lg uppercase tracking-wider text-bone">{title}</h2>
      <ul className="mt-4 space-y-3">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-sm text-haze transition-colors hover:text-neon">
        {children}
      </Link>
    </li>
  );
}
