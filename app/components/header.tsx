"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SITE, whatsappLink } from "@/lib/site";
import { InstagramIcon, MenuIcon, WhatsAppIcon } from "./icons";
import { Scramble } from "./scramble";
import { Ticker } from "./zine";

const NAV = [
  { label: "Shop all", href: "/shop" },
  { label: "Headwear", href: "/headwear" },
  { label: "T-shirts", href: "/t-shirts" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
];

const TICKER = ["SS1 out now", "RM 120", "Order on WhatsApp", "Deadz?", "Made in RSANC", "Malaysia"];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);

  // Close the menu whenever the route changes.
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <p className="sr-only">SS1 is out now. Every piece RM 120, ordered on WhatsApp.</p>
      <Ticker items={TICKER} className="py-1.5 [&_span]:text-sm md:[&_span]:text-base" speed={40} />

      <header className="sticky top-0 z-50 border-b border-line bg-ink/85 backdrop-blur-md">
        <div className="mx-auto grid h-16 max-w-[90rem] grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 md:h-20 md:px-8">
          <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
            {NAV.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`font-display text-[15px] uppercase tracking-wider transition-colors hover:text-neon ${
                    active ? "text-neon" : "text-bone"
                  }`}
                >
                  <Scramble text={item.label} />
                </Link>
              );
            })}
          </nav>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="-ml-2 justify-self-start p-2 lg:hidden"
          >
            <MenuIcon open={open} />
          </button>

          <Link href="/" className="group flex items-center gap-2" aria-label={`${SITE.name} home`}>
            <Image
              src="/images/logo-neon.png"
              alt=""
              width={496}
              height={282}
              priority
              sizes="120px"
              className="chroma h-10 w-auto md:h-12"
            />
            <span className="hidden font-display text-2xl tracking-wide sm:inline md:text-3xl">RSANC</span>
          </Link>

          <div className="flex items-center justify-end gap-4">
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-bone transition-colors hover:text-neon"
              aria-label={`RSANC on Instagram (${SITE.instagramHandle})`}
            >
              <InstagramIcon />
            </a>
            <a
              href={whatsappLink("Hey bro, I want to order from RSANC.")}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-10 items-center gap-2 bg-neon px-4 font-display text-[15px] uppercase tracking-wider text-ink transition-transform hover:-rotate-2 hover:scale-105 sm:inline-flex"
            >
              <WhatsAppIcon className="size-4" /> Order
            </a>
          </div>
        </div>
      </header>

      {/* Lives outside <header>: its backdrop blur would trap a fixed child. */}
      <div
        id="mobile-menu"
        hidden={!open}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className="fixed inset-0 z-[60] overflow-y-auto bg-ink lg:hidden"
      >
        <div className="flex h-16 items-center justify-between border-b border-line px-4 md:h-20 md:px-8">
          <span className="font-display text-2xl tracking-wide">RSANC DEADZ</span>
          <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="-mr-2 p-2">
            <MenuIcon open />
          </button>
        </div>
        <nav aria-label="Mobile" className="flex flex-col px-4 pt-4 md:px-8">
          {[{ label: "Home", href: "/" }, ...NAV].map((item, i) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`border-b border-line py-3 font-display text-6xl uppercase leading-none ${
                  active ? "text-neon" : i % 2 ? "text-outline" : "text-bone"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <p className="px-4 pt-8 font-scrawl text-4xl text-neon md:px-8" style={{ transform: "rotate(-4deg)" }}>
          deadz?
        </p>
        <div className="flex items-center gap-3 px-4 py-8 text-haze md:px-8">
          <InstagramIcon />
          <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
            Follow {SITE.instagramHandle}
          </a>
        </div>
      </div>
    </>
  );
}
