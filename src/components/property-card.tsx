"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { Property } from "@/lib/data";
import { formatPrice, pad } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface PropertyCardProps {
  property: Property;
  index?: number;
  variant?: "default" | "wide" | "compact" | "tall";
  showStatus?: boolean;
}

export function PropertyCard({
  property,
  index = 0,
  variant = "default",
  showStatus = true,
}: PropertyCardProps) {
  const aspect =
    variant === "wide"
      ? "aspect-[16/10]"
      : variant === "tall"
      ? "aspect-[3/4]"
      : variant === "compact"
      ? "aspect-[4/3]"
      : "aspect-[5/4]";

  return (
    <Link
      href={`/properties/${property.id}`}
      className="group block"
      aria-label={`${property.name} — ${property.city}`}
    >
      <div
        className={cn(
          "relative w-full overflow-hidden bg-bone",
          aspect,
          "border border-ink"
        )}
      >
        <Image
          src={property.cover}
          alt={`${property.name}, ${property.city}`}
          fill
          sizes="(min-width: 1280px) 40vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
        />

        {/* Top overlay */}
        <div className="absolute inset-x-0 top-0 p-3 md:p-4 flex items-start justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] bg-paper text-ink px-2 py-1 border border-ink">
            {pad(index + 1)} / {property.kind}
          </span>
          {showStatus && (
            <span
              className={cn(
                "font-mono text-[10px] uppercase tracking-[0.18em] px-2 py-1 border",
                property.status === "available"
                  ? "bg-paper text-ink border-ink"
                  : property.status === "in-negotiation"
                  ? "bg-vermillion text-paper border-vermillion"
                  : "bg-ink text-paper border-ink"
              )}
            >
              <span className="inline-block w-1 h-1 rounded-full bg-current mr-1.5 align-middle" />
              {property.status === "in-negotiation" ? "In Negotiation" : property.status === "private" ? "Private Mandate" : "Available"}
            </span>
          )}
        </div>

        {/* Bottom: price + ref */}
        <div className="absolute inset-x-0 bottom-0 p-3 md:p-4 flex items-end justify-between">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper bg-ink/65 backdrop-blur-md px-2 py-1">
            {property.ref}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper bg-ink/65 backdrop-blur-md px-2 py-1">
            {formatPrice(property.price, property.currency)}
          </span>
        </div>

        {/* Hover reveal — vermillion sheet */}
        <motion.div
          className="absolute inset-0 bg-vermillion/0 group-hover:bg-vermillion/0 pointer-events-none"
          aria-hidden="true"
        />

        {/* Hover CTA — bottom slide */}
        <div className="absolute inset-x-0 -bottom-12 group-hover:bottom-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] bg-ink text-paper px-3 md:px-4 py-2 flex items-center justify-between">
          <span className="text-[12px] tracking-tight">View dossier</span>
          <ArrowRight />
        </div>
      </div>

      {/* Below — meta */}
      <div className="pt-4 grid grid-cols-12 gap-3 items-baseline">
        <div className="col-span-8">
          <h3 className="text-lg md:text-xl font-medium tracking-tight leading-tight">
            {property.name}
          </h3>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone mt-1">
            {property.city} · {property.country}
          </p>
        </div>
        <div className="col-span-4 text-right font-mono text-[11px] uppercase tracking-[0.18em] text-ink/80 leading-relaxed">
          <div>{property.bedrooms} bed · {property.bathrooms} ba</div>
          <div className="text-stone">{property.sqft.toLocaleString()} sqft</div>
        </div>
      </div>
    </Link>
  );
}

function ArrowRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4" className="transition-transform duration-300 group-hover:translate-x-1">
      <path d="M2 7H12" strokeLinecap="square" />
      <path d="M8 3L12 7L8 11" strokeLinecap="square" />
    </svg>
  );
}
