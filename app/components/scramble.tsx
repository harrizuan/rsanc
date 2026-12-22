"use client";

import { useRef, useState } from "react";

const GLYPHS = "DEADZ?RSANC!#%&*/<>";

/**
 * Text that scrambles through glitch characters on hover/focus, then
 * resolves. The real text is always in the DOM for search engines and
 * screen readers; the scramble is a visual layer on top.
 */
export function Scramble({ text, className = "" }: { text: string; className?: string }) {
  const [shown, setShown] = useState(text);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const run = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (timer.current) clearInterval(timer.current);
    let frame = 0;
    timer.current = setInterval(() => {
      frame++;
      const resolved = Math.floor(frame / 2);
      setShown(
        text
          .split("")
          .map((ch, i) => (ch === " " || i < resolved ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join(""),
      );
      if (resolved >= text.length && timer.current) {
        clearInterval(timer.current);
        setShown(text);
      }
    }, 30);
  };

  return (
    <span className={`relative inline-block ${className}`} onPointerEnter={run} onFocus={run}>
      <span className="invisible">{text}</span>
      <span aria-hidden="true" className="absolute inset-0 whitespace-nowrap">
        {shown}
      </span>
      <span className="sr-only">{text}</span>
    </span>
  );
}
