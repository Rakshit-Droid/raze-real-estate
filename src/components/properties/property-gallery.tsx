"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

export function PropertyGallery({ images, alt }: { images: string[]; alt: string }) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);

  const next = () => setIndex((i) => (i + 1) % images.length);
  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 md:gap-4">
      {/* Hero image */}
      <button
        onClick={() => setOpen(true)}
        className="lg:col-span-8 group relative aspect-[4/3] md:aspect-[16/10] overflow-hidden border border-ink bg-bone block"
      >
        <Image
          src={images[index]}
          alt={alt}
          fill
          priority
          sizes="(min-width: 1024px) 66vw, 100vw"
          className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        />
        <div className="absolute top-3 left-3 md:top-4 md:left-4 font-mono text-[10px] uppercase tracking-[0.18em] bg-paper text-ink px-2 py-1 border border-ink">
          {String(index + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
        </div>
        <div className="absolute bottom-3 right-3 md:bottom-4 md:right-4 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] bg-ink/65 backdrop-blur-md text-paper px-3 py-1.5">
          <ZoomIcon /> Open gallery
        </div>
      </button>

      {/* Right thumbnail strip */}
      <div className="lg:col-span-4 grid grid-cols-4 lg:grid-cols-2 gap-2 md:gap-3">
        {images.slice(0, 4).map((src, i) => (
          <button
            key={src + i}
            onClick={() => setIndex(i)}
            className={cn(
              "relative aspect-square lg:aspect-[4/3] overflow-hidden border bg-bone transition-colors",
              i === index ? "border-vermillion ring-1 ring-vermillion" : "border-ink/30 hover:border-ink"
            )}
          >
            <Image
              src={src}
              alt={`${alt} — image ${i + 1}`}
              fill
              sizes="(min-width: 1024px) 17vw, 25vw"
              className="object-cover"
            />
            {i === 3 && images.length > 4 && (
              <div className="absolute inset-0 grid place-items-center bg-ink/65 text-paper font-mono text-[11px] uppercase tracking-[0.18em]">
                +{images.length - 4} more
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[90] bg-ink/95 backdrop-blur-md grid place-items-center p-4 md:p-12"
          >
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 md:top-6 md:right-6 grid place-items-center w-10 h-10 rounded-full border border-paper/40 text-paper hover:bg-paper hover:text-ink transition-colors"
              aria-label="Close gallery"
            >
              <svg width="14" height="14" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M2 2L11 11M11 2L2 11" strokeLinecap="square" />
              </svg>
            </button>
            <div className="absolute top-4 left-4 md:top-6 md:left-6 font-mono text-[11px] uppercase tracking-[0.18em] text-paper">
              {String(index + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
            </div>

            <button
              onClick={prev}
              className="absolute left-4 md:left-8 grid place-items-center w-10 h-10 md:w-12 md:h-12 rounded-full border border-paper/40 text-paper hover:bg-paper hover:text-ink transition-colors"
              aria-label="Previous image"
            >
              <ArrowIcon dir="left" />
            </button>
            <button
              onClick={next}
              className="absolute right-4 md:right-8 grid place-items-center w-10 h-10 md:w-12 md:h-12 rounded-full border border-paper/40 text-paper hover:bg-paper hover:text-ink transition-colors"
              aria-label="Next image"
            >
              <ArrowIcon dir="right" />
            </button>

            <motion.div
              key={images[index]}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] as const }}
              className="relative w-full max-w-6xl aspect-[16/10]"
            >
              <Image
                src={images[index]}
                alt={alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ZoomIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M2 5V2H5M11 5V2H8M2 8V11H5M11 8V11H8" strokeLinecap="square" />
    </svg>
  );
}

function ArrowIcon({ dir }: { dir: "left" | "right" }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4" className={dir === "left" ? "rotate-180" : ""}>
      <path d="M2 7H12" strokeLinecap="square" />
      <path d="M8 3L12 7L8 11" strokeLinecap="square" />
    </svg>
  );
}
