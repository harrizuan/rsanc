"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";
import { InstagramIcon, MenuIcon } from "./icons";

const NAV = [
  { label: "Shop all", href: "/shop" },
  { label: "Headwear", href: "/headwear" },
  { label: "T-shirts", href: "/t-shirts" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
];

function isActive(pathname: string, href: string) {
  if (pathname === href) return true;
  return false;
}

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
      <p className="bg-neon px-4 py-2 text-center text-[13px] font-medium text-ink">
        SS1 is out now. Every piece RM 120, ordered on WhatsApp.
      </p>
      <header className="sticky top-0 z-50 border-b border-line bg-ink/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 md:h-20 md:px-8">
          <Link href="/" className="flex items-center gap-3" aria-label={`${SITE.name} home`}>
            <Image
              src="/images/logo.png"
              alt=""
              width={500}
              height={500}
              priority
              sizes="64px"
              className="size-12 object-contain md:size-16"
            />
            <span className="font-display text-xl tracking-wide md:text-2xl">RSANC DEADZ</span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {NAV.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-2 text-[15px] transition-colors hover:text-bone ${
                    active ? "text-bone after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-neon" : "text-haze"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-haze transition-colors hover:text-neon"
              aria-label={`RSANC on Instagram (${SITE.instagramHandle})`}
            >
              <InstagramIcon />
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="-mr-2 p-2 lg:hidden"
          >
            <MenuIcon open={open} />
          </button>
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
        <div className="flex h-16 items-center justify-between border-b border-line px-5 md:h-20 md:px-8">
          <span className="font-display text-xl tracking-wide md:text-2xl">RSANC DEADZ</span>
          <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="-mr-2 p-2">
            <MenuIcon open />
          </button>
        </div>
        <nav aria-label="Mobile" className="flex flex-col px-5 pt-6 md:px-8">
          {[{ label: "Home", href: "/" }, ...NAV].map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`border-b border-line py-4 font-display text-4xl uppercase ${
                  active ? "text-neon" : "text-bone"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-3 px-5 py-8 text-haze">
          <InstagramIcon />
          <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
            Follow {SITE.instagramHandle}
          </a>
        </div>
      </div>
    </>
  );
}
