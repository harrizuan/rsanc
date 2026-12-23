"use client";

import Image from "next/image";
import { useRef } from "react";
import { drag, grab, play, release, toggle, useDeck } from "@/lib/deck";

/** Flat vinyl. `platter` is a track id, or "any" to turn with whatever is on. */
export function Vinyl({ platter, colour, label = "#000", className = "" }: { platter: string; colour?: string; label?: string; className?: string }) {
  return (
    <div className={`vinyl aspect-square rounded-full ${className}`} style={colour ? ({ "--vinyl": colour } as React.CSSProperties) : undefined}>
      <div data-platter={platter} className="absolute inset-0">
        <span className="absolute inset-[33%] rounded-full" style={{ background: label }} />
        <span className="absolute left-[49%] top-[35%] h-[7%] w-[2%] bg-neon" />
        <span className="absolute inset-[48.5%] rounded-full bg-bone" />
      </div>
      <span className="vinyl-shine absolute inset-0 rounded-full" />
    </div>
  );
}

/** The record tucked in a product's sleeve. Slides out when its beat is on. */
export function SleeveVinyl({ track, colour }: { track: string; colour: string }) {
  const deck = useDeck();
  const on = deck.playing && deck.track === track;
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-x-[5%] top-0 transition-transform duration-500 ease-[cubic-bezier(.2,1.3,.4,1)] ${
        on ? "-translate-y-[27%]" : "-translate-y-[9%] group-hover:-translate-y-[20%]"
      }`}
    >
      <Vinyl platter={track} colour={colour} />
    </div>
  );
}

/** Round play/stop button for one product's beat. */
export function BeatButton({ track, name, className = "" }: { track: string; name: string; className?: string }) {
  const deck = useDeck();
  const on = deck.playing && deck.track === track;
  return (
    <button
      type="button"
      onClick={() => toggle(track)}
      aria-pressed={on}
      aria-label={`${on ? "Stop" : "Play"} the ${name} beat`}
      className={`grid place-items-center rounded-full transition-transform hover:scale-110 active:scale-95 ${
        on ? "bg-neon text-ink" : "bg-ink text-bone"
      } ${className}`}
    >
      <PlayIcon on={on} />
    </button>
  );
}

export function PlayIcon({ on, className = "size-[38%]" }: { on: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className={className}>
      {on ? <path d="M3 2h3.6v12H3zM9.4 2H13v12H9.4z" /> : <path d="M3.5 1.4L14 8 3.5 14.6z" />}
    </svg>
  );
}

/** The hero turntable: press the label to play, drag the record to scratch. */
export function Turntable() {
  const deck = useDeck();
  const disc = useRef<HTMLDivElement>(null);
  const hand = useRef<{ angle: number; time: number } | null>(null);

  const angleAt = (e: React.PointerEvent) => {
    const r = disc.current!.getBoundingClientRect();
    return (Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180) / Math.PI;
  };

  const down = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    hand.current = { angle: angleAt(e), time: e.timeStamp };
    grab();
  };
  const move = (e: React.PointerEvent) => {
    const from = hand.current;
    if (!from) return;
    const angle = angleAt(e);
    const turned = ((angle - from.angle + 540) % 360) - 180;
    const dt = (e.timeStamp - from.time) / 1000;
    if (dt <= 0) return;
    drag(turned / dt);
    hand.current = { angle, time: e.timeStamp };
  };
  const up = () => {
    if (!hand.current) return;
    hand.current = null;
    release();
  };

  return (
    <div className="relative aspect-square w-full select-none">
      <div
        ref={disc}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        data-cursor="scratch"
        className="vinyl absolute inset-0 touch-pan-y rounded-full"
      >
        <div data-platter="any" className="absolute inset-0">
          <span className="absolute inset-[29%] overflow-hidden rounded-full bg-ink ring-[0.6vmin] ring-neon">
            <Image
              src="/images/logo-neon.png"
              alt="RSANC DEADZ neon logo: two hand-drawn faces in caps, one with a crown"
              fill
              priority
              draggable={false}
              sizes="(min-width: 1024px) 24rem, 45vw"
              className="object-contain p-[3%]"
            />
          </span>
          <span className="absolute left-1/2 top-[32%] -translate-x-1/2 font-display text-[clamp(0.6rem,1.4vw,1.2rem)] uppercase tracking-wider text-neon">
            SS1
          </span>
        </div>
        <span className="vinyl-shine pointer-events-none absolute inset-0 rounded-full" />
      </div>
      <button
        type="button"
        onClick={() => (deck.playing ? toggle() : play())}
        aria-pressed={deck.playing}
        aria-label={deck.playing ? "Stop the record" : "Play the record"}
        className="absolute bottom-[31%] left-1/2 grid size-[11%] -translate-x-1/2 place-items-center rounded-full bg-paper text-ink shadow-[3px_4px_0_#000] transition-transform hover:scale-110 active:scale-95"
      >
        <PlayIcon on={deck.playing} />
      </button>
      {/* Tonearm: parked off the record until something plays. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 100 300"
        className="pointer-events-none absolute -top-[2%] right-[2%] lg:right-[-5%] h-[66%] origin-[50%_12%] transition-transform duration-700 ease-[cubic-bezier(.3,1.2,.5,1)]"
        style={{ transform: `rotate(${deck.playing ? 14 : 2}deg)` }}
      >
        <circle cx="50" cy="36" r="30" fill="#ece4d2" stroke="#000" strokeWidth="4" />
        <circle cx="50" cy="36" r="13" fill="#000" />
        <rect x="38" y="-6" width="24" height="26" fill="#000" />
        <path d="M50 48V214L36 252" fill="none" stroke="#000" strokeWidth="15" strokeLinejoin="round" />
        <path d="M50 48V214L36 252" fill="none" stroke="#ece4d2" strokeWidth="8" strokeLinejoin="round" />
        <path d="M44 240L22 232 8 284 30 292z" fill="#ece4d2" stroke="#000" strokeWidth="4" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
