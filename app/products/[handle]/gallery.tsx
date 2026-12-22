"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProductImage } from "@/lib/catalog";
import { Tape } from "../../components/zine";

export function Gallery({ images, colour }: { images: ProductImage[]; colour: string }) {
  const [index, setIndex] = useState(0);
  const current = images[index];

  return (
    <div className="flex min-w-0 flex-col-reverse gap-3 md:grid md:grid-cols-[5rem_minmax(0,1fr)] md:items-start">
      <div role="tablist" aria-label="Product photos" className="flex gap-3 md:flex-col">
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Photo ${i + 1} of ${images.length}`}
            onClick={() => setIndex(i)}
            className={`relative size-16 shrink-0 border bg-stage transition-colors md:size-20 ${
              i === index ? "border-neon -rotate-3" : "border-transparent hover:border-line"
            }`}
          >
            <Image src={img.src} alt="" fill sizes="80px" className="object-contain p-1.5" />
          </button>
        ))}
      </div>

      <div className="group relative aspect-square w-full bg-stage" role="tabpanel" data-cursor="zoom">
        <Tape className="left-0 -top-2" rotate={-20} />
        <Tape className="right-0 -top-2" rotate={18} />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 grid select-none place-items-center overflow-hidden font-display text-[28vw] uppercase leading-none text-transparent [-webkit-text-stroke:1px_var(--color-line)] lg:text-[16vw]"
        >
          {colour}
        </span>
        <Image
          key={current.src}
          src={current.src}
          alt={current.alt}
          fill
          priority={index === 0}
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="chroma object-contain p-[7%]"
        />
        {images.length > 1 && (
          <div className="absolute inset-x-0 bottom-0 flex justify-between p-3">
            <GalleryArrow
              label="Previous photo"
              onClick={() => setIndex((index - 1 + images.length) % images.length)}
              d="M10 3L5 8l5 5"
            />
            <GalleryArrow label="Next photo" onClick={() => setIndex((index + 1) % images.length)} d="M6 3l5 5-5 5" />
          </div>
        )}
      </div>
    </div>
  );
}

function GalleryArrow({ label, onClick, d }: { label: string; onClick: () => void; d: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid size-12 place-items-center bg-paper text-ink shadow-[3px_3px_0_#000] transition-colors hover:bg-neon"
    >
      <svg className="size-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d={d} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
