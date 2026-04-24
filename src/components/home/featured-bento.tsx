"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { PROPERTIES } from "@/lib/data";
import { formatPrice } from "@/lib/utils";

export function FeaturedBento() {
  // Hand-pick 5 — visually balanced bento
  const featured = [
    PROPERTIES.find((p) => p.id === "fold-penthouse")!,
    PROPERTIES.find((p) => p.id === "house-on-stone")!,
    PROPERTIES.find((p) => p.id === "tower-suite-xii")!,
    PROPERTIES.find((p) => p.id === "burj-residence-04")!,
    PROPERTIES.find((p) => p.id === "casa-negra")!,
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4">
      {/* Hero feature — large left */}
      <BentoTile property={featured[0]} className="md:col-span-7 md:row-span-2 aspect-[5/4] md:aspect-auto md:min-h-[640px]" size="lg" />
      {/* Top right */}
      <BentoTile property={featured[1]} className="md:col-span-5 aspect-[4/3] md:aspect-[16/12]" size="md" />
      {/* Bottom right */}
      <BentoTile property={featured[2]} className="md:col-span-5 aspect-[4/3] md:aspect-[16/12]" size="md" />
      {/* Wide bottom left */}
      <BentoTile property={featured[3]} className="md:col-span-7 aspect-[16/9] md:aspect-[16/9]" size="md" />
      {/* Far bottom right */}
      <BentoTile property={featured[4]} className="md:col-span-5 aspect-[4/3] md:aspect-[16/9]" size="md" />
    </div>
  );
}

interface TileProps {
  property: typeof PROPERTIES[number];
  className?: string;
  size: "lg" | "md";
}

function BentoTile({ property, className = "", size }: TileProps) {
  return (
    <Link
      href={`/properties/${property.id}`}
      className={`group relative block overflow-hidden border border-ink bg-bone ${className}`}
    >
      <Image
        src={property.cover}
        alt={`${property.name}, ${property.city}`}
        fill
        sizes={size === "lg" ? "(min-width: 768px) 60vw, 100vw" : "(min-width: 768px) 40vw, 100vw"}
        className="object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
      />

      {/* Gradient at bottom */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-ink/10 to-transparent pointer-events-none" />

      {/* Top tag */}
      <div className="absolute top-3 left-3 md:top-4 md:left-4 flex items-center gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] bg-paper text-ink px-2 py-1 border border-ink">
          {property.kind}
        </span>
        {property.status === "in-negotiation" && (
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] bg-vermillion text-paper px-2 py-1 border border-vermillion">
            <span className="inline-block w-1 h-1 rounded-full bg-current mr-1.5 align-middle" />
            In Negotiation
          </span>
        )}
        {property.status === "private" && (
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] bg-ink text-paper px-2 py-1 border border-ink">
            Private Mandate
          </span>
        )}
      </div>

      {/* Bottom — label + price */}
      <div className="absolute inset-x-3 bottom-3 md:inset-x-4 md:bottom-4 text-paper">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/75">
              {property.ref} · {property.city}
            </p>
            <h3
              className="display-lg leading-[0.94] mt-1 text-paper"
              style={{ fontSize: size === "lg" ? "clamp(2rem,4vw,3.6rem)" : "clamp(1.5rem,2.6vw,2.2rem)" }}
            >
              {property.name}
            </h3>
            {size === "lg" && (
              <p className="text-paper/85 text-sm mt-3 max-w-md leading-relaxed">
                {property.summary}
              </p>
            )}
          </div>
          <motion.span
            whileHover={{ x: 2, y: -2 }}
            transition={{ type: "spring", stiffness: 320, damping: 22 }}
            className="grid place-items-center w-10 h-10 md:w-12 md:h-12 rounded-full bg-paper text-ink shrink-0"
          >
            <ArrowUpRight />
          </motion.span>
        </div>

        <div className="mt-3 pt-3 border-t border-paper/20 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-paper/85">
          <span>{formatPrice(property.price, property.currency)}</span>
          <span>{property.bedrooms} bed · {property.bathrooms} ba · {property.sqft.toLocaleString()} sqft</span>
        </div>
      </div>
    </Link>
  );
}

function ArrowUpRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M3.5 9.5L9.5 3.5" strokeLinecap="square" />
      <path d="M4.5 3.5H9.5V8.5" strokeLinecap="square" />
    </svg>
  );
}
