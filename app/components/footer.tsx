import Link from "next/link";
import { CATEGORIES } from "@/lib/catalog";
import { SITE, whatsappLink } from "@/lib/site";
import { DropAlert } from "./drop-alert";
import { InstagramIcon, WhatsAppIcon } from "./icons";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <DropAlert />

      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:px-8">
        <div className="max-w-xs">
          <p className="font-display text-3xl">RSANC DEADZ</p>
          <p className="mt-3 text-sm leading-relaxed text-haze">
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
          <FooterLink href="/faq#delivery">Delivery & payment</FooterLink>
          <FooterLink href="/faq#sizing">Sizing</FooterLink>
          <FooterLink href="/privacy">Privacy</FooterLink>
        </FooterList>

        <FooterList title="Talk to us">
          <li>
            <a
              href={whatsappLink("Hey bro, I have a question about RSANC.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-haze transition-colors hover:text-bone"
            >
              <WhatsAppIcon className="size-4" /> {SITE.whatsappDisplay}
            </a>
          </li>
          <li>
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-haze transition-colors hover:text-bone"
            >
              <InstagramIcon className="size-4" /> {SITE.instagramHandle}
            </a>
          </li>
          <FooterLink href="/about">About RSANC</FooterLink>
        </FooterList>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-xs text-haze md:px-8">
          <p>© {new Date().getFullYear()} {SITE.name}. Made in Malaysia.</p>
          <p>Prices in Malaysian ringgit (RM).</p>
        </div>
      </div>
    </footer>
  );
}

function FooterList({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-sm font-medium text-bone">{title}</h2>
      <ul className="mt-4 space-y-3">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-sm text-haze transition-colors hover:text-bone">
        {children}
      </Link>
    </li>
  );
}
