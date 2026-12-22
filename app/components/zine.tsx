/**
 * Zine kit: the raw pieces the site is built from. Ticker tape, paper
 * stickers and masking tape. All server components, pure CSS motion.
 */
import type { CSSProperties, ReactNode } from "react";

type TickerProps = {
  items: string[];
  /** Seconds for one loop. */
  speed?: number;
  reverse?: boolean;
  tone?: "neon" | "paper" | "ink" | "bruise";
  className?: string;
  style?: CSSProperties;
};

const TONES = {
  neon: "bg-neon text-ink",
  paper: "bg-paper text-ink",
  ink: "bg-ink text-bone border-y border-line",
  bruise: "bg-bruise text-bone",
};

/** Endless strip of tape-style text. Decorative: hidden from screen readers. */
export function Ticker({ items, speed = 28, reverse = false, tone = "neon", className = "", style }: TickerProps) {
  const run = [...items, ...items, ...items, ...items];
  return (
    <div aria-hidden="true" className={`overflow-hidden ${TONES[tone]} ${className}`} style={style}>
      <div
        className={`flex w-max ${reverse ? "animate-marquee-rev" : "animate-marquee"}`}
        style={{ "--marquee-speed": `${speed}s` } as CSSProperties}
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {run.map((item, i) => (
              <span key={`${copy}-${i}`} className="flex items-center whitespace-nowrap px-5 font-display text-lg uppercase tracking-wide md:text-xl">
                {item}
                <Star className="ml-10 size-4" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Two tapes crossing over each other, like hazard tape on a wall. */
export function CrossTape({ a, b }: { a: string[]; b: string[] }) {
  return (
    <div aria-hidden="true" className="relative h-40 overflow-hidden md:h-48">
      <Ticker items={a} tone="neon" className="absolute inset-x-[-5%] top-10 -rotate-[4deg] py-2.5 md:top-12" />
      <Ticker items={b} tone="paper" reverse speed={34} className="absolute inset-x-[-5%] top-14 rotate-[3deg] py-2.5 md:top-16" />
    </div>
  );
}

export function Star({ className = "size-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0l2.6 8.4L23 6l-6 6.1 6 6-8.4-2.5L12 24l-2.6-8.4L1 18.1l6-6.1-6-6 8.4 2.4z" />
    </svg>
  );
}

type StickerProps = {
  children: ReactNode;
  rotate?: number;
  className?: string;
  tone?: "paper" | "neon" | "bruise";
};

const STICKER_TONES = {
  paper: "sticker",
  neon: "bg-neon text-ink shadow-[3px_4px_0_rgb(0_0_0/0.55)]",
  bruise: "bg-bruise text-bone shadow-[3px_4px_0_rgb(0_0_0/0.55)]",
};

/** A slapped-on paper sticker. */
export function Sticker({ children, rotate = -6, className = "", tone = "paper" }: StickerProps) {
  return (
    <span
      className={`inline-block px-3 py-1.5 font-display uppercase leading-none ${STICKER_TONES[tone]} ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {children}
    </span>
  );
}

/** A strip of masking tape. Position it with className. */
export function Tape({ className = "", rotate = -8 }: { className?: string; rotate?: number }) {
  return <span aria-hidden="true" className={`tape z-10 ${className}`} style={{ transform: `rotate(${rotate}deg)` }} />;
}
