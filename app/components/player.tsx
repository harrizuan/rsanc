"use client";

import Link from "next/link";
import { BEATS } from "@/lib/beats";
import { getProduct, productTitle } from "@/lib/catalog";
import { skip, toggle, useDeck } from "@/lib/deck";
import { PlayIcon } from "./record";

/** The strip at the very top: what's on the deck, and the way to its product. */
export function Player() {
  const deck = useDeck();
  const product = getProduct(deck.track);
  if (!product) return null;
  const title = productTitle(product);

  return (
    <section aria-label="Beat player" className="flex h-11 items-stretch bg-neon font-display uppercase text-ink">
      <button
        type="button"
        onClick={() => toggle()}
        aria-pressed={deck.playing}
        aria-label={deck.playing ? "Stop the beat" : "Play the beat"}
        className="grid w-14 shrink-0 place-items-center bg-ink text-neon hover:text-bone"
      >
        <PlayIcon on={deck.playing} className="size-4" />
      </button>
      <button type="button" onClick={() => skip(-1)} aria-label="Previous beat" className="grid w-11 shrink-0 place-items-center hover:bg-ink hover:text-neon">
        <SkipIcon className="-scale-x-100" />
      </button>
      <button type="button" onClick={() => skip(1)} aria-label="Next beat" className="grid w-11 shrink-0 place-items-center hover:bg-ink hover:text-neon">
        <SkipIcon />
      </button>
      <span aria-hidden="true" className="flex shrink-0 items-end gap-[3px] px-2 pb-3 pt-2.5">
        {["kick", "snare", "kick", "snare"].map((beat, i) => (
          <span key={i} data-beat={beat} className="eq w-1 bg-ink" style={{ "--h": [0.35, 0.2, 0.25, 0.4][i] } as React.CSSProperties} />
        ))}
      </span>
      <p className="flex min-w-0 flex-1 items-center gap-3 px-2 text-sm tracking-wide md:text-base" aria-live="polite">
        <span className="truncate">{deck.playing ? title : "Press play. Every piece has its own beat"}</span>
        {deck.playing && <span className="hidden shrink-0 opacity-70 sm:inline">{BEATS[deck.track].bpm} BPM</span>}
      </p>
      <Link
        href={`/products/${product.handle}`}
        className={`shrink-0 items-center bg-ink px-4 text-sm tracking-wider text-bone hover:text-neon md:px-8 md:text-base ${deck.playing ? "flex" : "hidden"}`}
      >
        Cop it
      </Link>
    </section>
  );
}

function SkipIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className={`size-4 ${className}`}>
      <path d="M2 2l8 6-8 6zM11 2h3v12h-3z" />
    </svg>
  );
}
