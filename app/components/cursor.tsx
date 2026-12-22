"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Neon cursor for mouse users: a dot that sticks to the pointer and a ring
 * that trails it. Over anything with data-cursor="…" the ring grows and
 * shows that word. Touch devices and reduced-motion users keep the system cursor.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || calm) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- enabling depends on browser-only media queries
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");

    let x = -100, y = -100, rx = -100, ry = -100, raf = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor]");
      setLabel(target?.dataset.cursor ?? "");
      const interactive = (e.target as HTMLElement | null)?.closest("a,button,label,summary");
      ring.current?.classList.toggle("is-hot", Boolean(interactive));
    };
    const tick = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  if (!enabled) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100]">
      <div ref={dot} className="absolute -left-1 -top-1 size-2 rounded-full bg-neon" />
      <div
        ref={ring}
        className={`absolute grid place-items-center rounded-full border border-neon mix-blend-difference transition-[width,height,margin,background-color] duration-200 [&.is-hot]:bg-neon/20 ${
          label ? "-ml-12 -mt-12 size-24 bg-neon" : "-ml-5 -mt-5 size-10"
        }`}
      >
        {label && <span className="font-display text-sm uppercase tracking-wider text-ink">{label}</span>}
      </div>
    </div>
  );
}
