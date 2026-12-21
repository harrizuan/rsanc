"use client";

import { useEffect, useRef, useState } from "react";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "../../components/icons";

type Props = {
  sizes: string[];
  defaultSize: string;
  inStock: boolean;
  messageParts: { colour: string; noun: string; drop: string; price: string; url: string };
  stickyLabel: string;
};

export function BuyPanel({ sizes, defaultSize, inStock, messageParts, stickyLabel }: Props) {
  const [size, setSize] = useState(defaultSize);
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const [showSticky, setShowSticky] = useState(false);

  // Show a compact order bar on mobile once the main button scrolls away.
  useEffect(() => {
    const el = buttonRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setShowSticky(!entry.isIntersecting && entry.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const multi = sizes.length > 1;
  const { colour, noun, drop, price, url } = messageParts;
  const message = `Hey bro, I want the RSANC ${colour} ${noun} ${drop} (${price}${multi ? `, size ${size}` : ""}). ${url}`;
  const href = whatsappLink(message);
  const label = inStock ? (multi ? `Order size ${size} on WhatsApp` : "Order on WhatsApp") : "Sold out";

  return (
    <>
      <fieldset className="mt-8">
        <legend className="mb-3 text-sm text-haze">
          Size: <span className="text-bone">{size}</span>
        </legend>
        <div className="flex flex-wrap gap-3">
          {sizes.map((s) => (
            <label
              key={s}
              className={`grid h-12 min-w-14 cursor-pointer place-items-center border px-4 text-sm transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-neon ${
                s === size ? "border-neon bg-neon/10 text-bone" : "border-line text-haze hover:border-bone hover:text-bone"
              }`}
            >
              <input
                type="radio"
                name="size"
                value={s}
                checked={s === size}
                onChange={() => setSize(s)}
                className="sr-only"
              />
              {s}
            </label>
          ))}
        </div>
      </fieldset>

      {inStock ? (
        <a
          ref={buttonRef}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 flex h-16 w-full items-center justify-center gap-3 bg-neon text-lg font-medium text-ink transition-colors hover:bg-bone"
        >
          <WhatsAppIcon /> {label}
        </a>
      ) : (
        <p className="mt-6 flex h-16 w-full items-center justify-center border border-line text-haze">Sold out</p>
      )}
      <p className="mt-3 text-center text-sm text-haze">Opens WhatsApp with your order written out. You confirm before paying.</p>

      {inStock && (
        <div
          data-sticky-buy
          aria-hidden={!showSticky}
          className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ink/95 p-3 backdrop-blur-md transition-transform duration-300 lg:hidden ${
            showSticky ? "translate-y-0" : "translate-y-full"
          }`}
        >
          <div className="mx-auto flex max-w-7xl items-center gap-3">
            <p className="min-w-0 flex-1 truncate text-sm">{stickyLabel}</p>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={showSticky ? 0 : -1}
              className="flex h-12 shrink-0 items-center gap-2 bg-neon px-5 font-medium text-ink"
            >
              <WhatsAppIcon className="size-4" /> {multi ? `Order ${size}` : "Order"}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
