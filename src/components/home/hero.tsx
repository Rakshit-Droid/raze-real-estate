"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Cta } from "@/components/cta-button";
import { STATS } from "@/lib/data";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1800&q=85";

export function HomeHero() {
  return (
    <section className="relative min-h-[100dvh] pt-28 md:pt-32 pb-12 md:pb-16 px-6 md:px-12 overflow-hidden">
      <div className="mx-auto max-w-[1480px] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 h-full">
        {/* LEFT — Editorial */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          {/* Top eyebrow row */}
          <motion.div
            initial={{ y: 24, opacity: 0, filter: "blur(8px)" }}
            animate={{ y: 0, opacity: 1, filter: "blur(0)" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
            className="flex flex-wrap items-center gap-3 md:gap-5 font-mono text-[10px] uppercase tracking-[0.18em] text-stone"
          >
            <span className="inline-flex items-center gap-2">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-vermillion ticker-dot" />
              Q2 / 2026 Mandates Open
            </span>
            <span className="hidden md:inline-block w-px h-3 bg-ink/20" />
            <span>{STATS.activeListings} Active Listings</span>
            <span className="hidden md:inline-block w-px h-3 bg-ink/20" />
            <span>{STATS.cities} Cities · {STATS.countries} Countries</span>
            <span className="hidden md:inline-block w-px h-3 bg-ink/20" />
            <span className="text-ink">Since {STATS.founded}</span>
          </motion.div>

          {/* Main display headline */}
          <div className="mt-10 md:mt-14 lg:mt-0">
            <motion.h1
              initial={{ y: 36, opacity: 0, filter: "blur(10px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0)" }}
              transition={{ delay: 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] as const }}
              className="display-xl text-ink"
              style={{ fontSize: "clamp(2.8rem, 7vw, 7rem)" }}
            >
              International
              <br />
              real estate
              <br />
              for{" "}
              <span className="editorial text-vermillion italic" style={{ fontSize: "0.92em" }}>
                penthouses
              </span>
              <br />
              {"& "}estates.
            </motion.h1>

            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.55, duration: 0.9, ease: [0.16, 1, 0.3, 1] as const }}
              className="mt-8 md:mt-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
            >
              <p className="md:col-span-7 text-base md:text-[17px] text-ink/75 leading-relaxed max-w-xl">
                RAZE represents the world's most considered residences — penthouses, estates, and architectural commissions across 38 cities. Always by directors who have lived, restored, or commissioned the work themselves.
              </p>
              <div className="md:col-span-5 flex flex-wrap items-center gap-3">
                <Cta href="/contact" size="lg">Request Private Viewing</Cta>
                <Cta href="/properties" variant="outline" size="lg">View All Properties</Cta>
              </div>
            </motion.div>
          </div>

          {/* Bottom — running stats */}
          <motion.div
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.85, duration: 0.9, ease: [0.16, 1, 0.3, 1] as const }}
            className="mt-12 md:mt-16 lg:mt-0 grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-6 border-t border-ink pt-5"
          >
            <Stat label="Closed Volume" value="$11.4B" sub="since 2009" />
            <Stat label="Active Mandates" value="147" sub="Q2 2026" />
            <Stat label="Directors" value="26" sub="across 14 cities" />
            <Stat label="Avg. List → Close" value="74d" sub="trailing 12 mo." />
          </motion.div>
        </div>

        {/* RIGHT — image w/ overlays */}
        <div className="lg:col-span-5 relative min-h-[420px] lg:min-h-0">
          <motion.div
            initial={{ y: 32, opacity: 0, filter: "blur(12px)" }}
            animate={{ y: 0, opacity: 1, filter: "blur(0)" }}
            transition={{ delay: 0.25, duration: 1.1, ease: [0.16, 1, 0.3, 1] as const }}
            className="relative w-full h-full min-h-[420px] border border-ink overflow-hidden"
          >
            <Image
              src={HERO_IMAGE}
              alt="House on Stone, Provence — current RAZE mandate"
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />

            {/* Top-left tag */}
            <div className="absolute top-3 left-3 md:top-4 md:left-4 flex flex-col gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] bg-paper text-ink px-2 py-1 border border-ink">
                Current Feature
              </span>
            </div>

            {/* Bottom card overlay */}
            <div className="absolute bottom-3 left-3 right-3 md:bottom-4 md:left-4 md:right-4 bg-paper border border-ink p-3 md:p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="num-marker text-stone">RZ-FR-0091 · Estate</p>
                  <p className="text-base md:text-lg font-medium tracking-tight mt-0.5">House on Stone</p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone">
                    Provence, France · Marc Foubert, 2019
                  </p>
                </div>
                <Link
                  href="/properties/house-on-stone"
                  aria-label="View House on Stone"
                  className="raze-btn group grid place-items-center w-9 h-9 rounded-full bg-ink text-paper hover:bg-vermillion shrink-0"
                >
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="1.4" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <path d="M3.5 9.5L9.5 3.5" strokeLinecap="square" />
                    <path d="M4.5 3.5H9.5V8.5" strokeLinecap="square" />
                  </svg>
                </Link>
              </div>
              <div className="mt-3 pt-3 border-t border-ink/15 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-ink/80">
                <span>€14.9M</span>
                <span>7 bed · 6 ba · 12,400 sqft</span>
              </div>
            </div>

            {/* Editorial italic overlay */}
            <div className="absolute top-1/2 -translate-y-1/2 left-3 md:left-4 max-w-[220px] md:max-w-none">
              <span className="editorial text-paper italic text-[clamp(1.8rem,3vw,2.6rem)] leading-[0.96] mix-blend-difference">
                "Buildings with documented authorship."
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone">{label}</span>
      <span className="display-lg text-ink leading-none" style={{ fontSize: "clamp(1.6rem, 2.4vw, 2.4rem)" }}>
        {value}
      </span>
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone">{sub}</span>
    </div>
  );
}
