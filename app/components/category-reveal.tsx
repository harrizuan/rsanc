"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

type Row = { href: string; name: string; note: string; image: string };

/**
 * Giant category words. On a mouse, the product photo follows the pointer
 * while you hover a row. On touch screens the photo shows inline.
 */
export function CategoryReveal({ rows }: { rows: Row[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const float = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  const move = (e: React.PointerEvent) => {
    if (!wrap.current || !float.current || e.pointerType !== "mouse") return;
    const r = wrap.current.getBoundingClientRect();
    float.current.style.transform = `translate3d(${e.clientX - r.left}px, ${e.clientY - r.top}px, 0) translate(-50%, -50%) rotate(-6deg)`;
  };

  return (
    <div ref={wrap} className="relative" onPointerMove={move} onPointerLeave={() => setActive(null)}>
      <ul className="border-t border-line">
        {rows.map((row, i) => (
          <li key={row.href} className="border-b border-line">
            <Link
              href={row.href}
              data-cursor="shop"
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              className="group flex items-center justify-between gap-4 py-4 md:py-6"
            >
              <span className="flex items-baseline gap-4">
                <span className="font-display text-[clamp(3.5rem,13vw,11rem)] uppercase leading-[0.85] transition-[color,letter-spacing] duration-200 group-hover:tracking-wide group-hover:text-neon">
                  {row.name}
                </span>
              </span>
              <span className="relative size-24 shrink-0 bg-stage md:hidden">
                <Image src={row.image} alt="" fill sizes="96px" className="object-contain p-2" />
              </span>
              <span className="hidden max-w-[16rem] text-right text-sm uppercase tracking-widest text-haze md:block">
                {row.note}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div
        ref={float}
        aria-hidden="true"
        className={`pointer-events-none absolute left-0 top-0 z-10 hidden size-72 transition-opacity duration-150 md:block ${
          active === null ? "opacity-0" : "opacity-100"
        }`}
      >
        {rows.map((row, i) => (
          <Image
            key={row.href}
            src={row.image}
            alt=""
            fill
            sizes="288px"
            className={`chroma-on object-contain ${active === i ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>
    </div>
  );
}
