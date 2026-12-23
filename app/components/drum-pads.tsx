"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { BEATS } from "@/lib/beats";
import { getProduct } from "@/lib/catalog";
import { PADS, hitPad, skip, toggle, useDeck } from "@/lib/deck";

/** A beat machine: sixteen pads over whatever the deck is playing. */
export function DrumPads() {
  const deck = useDeck();
  const box = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState<Record<number, number>>({});
  const product = getProduct(deck.track);

  const hit = useCallback((i: number) => {
    hitPad(i);
    setLit((l) => ({ ...l, [i]: (l[i] ?? 0) + 1 }));
  }, []);

  // Keyboard plays the pads only while the machine is on screen.
  useEffect(() => {
    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.4 });
    if (box.current) io.observe(box.current);
    const onKey = (e: KeyboardEvent) => {
      if (!visible || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      const i = PADS.findIndex((p) => p.key === e.key.toLowerCase());
      if (i >= 0) hit(i);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      io.disconnect();
      window.removeEventListener("keydown", onKey);
    };
  }, [hit]);

  return (
    <div ref={box} className="w-full bg-paper p-4 text-ink shadow-[10px_12px_0_var(--color-bruise)] md:p-6">
      <div className="mb-4 flex items-stretch gap-3">
        <div className="min-w-0 flex-1 bg-[#1b2a12] px-3 py-2 font-display uppercase text-[#b9f27c]">
          <p className="truncate text-sm tracking-wider">
            {deck.playing && product ? `${product.colour} ${product.category === "headwear" ? "cap" : "tee"} beat` : "Deck stopped"}
          </p>
          <p className="text-2xl leading-tight tracking-wide">{BEATS[deck.track].bpm} BPM</p>
        </div>
        <button type="button" onClick={() => toggle()} aria-pressed={deck.playing} className="bg-neon px-4 font-display text-lg uppercase shadow-[0_4px_0_#000] active:translate-y-1 active:shadow-none">
          {deck.playing ? "Stop" : "Play"}
        </button>
        <button type="button" onClick={() => skip(1)} className="bg-ink px-4 font-display text-lg uppercase text-bone shadow-[0_4px_0_#7a1fd1] active:translate-y-1 active:shadow-none">
          Next
        </button>
      </div>
      <div className="grid grid-cols-4 gap-2 md:gap-3">
        {PADS.map((p, i) => (
          <button
            key={p.name}
            type="button"
            onPointerDown={(e) => {
              e.preventDefault();
              hit(i);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                if (!e.repeat) hit(i);
              }
            }}
            className="relative aspect-square touch-manipulation overflow-hidden rounded-md bg-[#17131a] text-left text-bone shadow-[inset_0_2px_0_#463c4c,0_4px_0_#000] active:translate-y-0.5"
          >
            {/* Re-keyed on every hit so the flash restarts. */}
            {lit[i] && <span key={lit[i]} className="pad-flash absolute inset-0" />}
            <span className="absolute bottom-1.5 left-2 font-display text-xs uppercase tracking-wide md:text-base">{p.name}</span>
            <kbd className="absolute right-2 top-1.5 hidden font-display text-sm uppercase text-haze [@media(pointer:fine)]:block">{p.key}</kbd>
          </button>
        ))}
      </div>
    </div>
  );
}
