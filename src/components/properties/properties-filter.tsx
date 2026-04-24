"use client";

import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Property, PropertyKind } from "@/lib/data";
import { PropertyCard } from "@/components/property-card";
import { cn } from "@/lib/utils";

type SortKey = "featured" | "price-asc" | "price-desc" | "sqft-desc" | "year-desc";

interface FiltersState {
  query: string;
  kinds: PropertyKind[];
  region: string | "All";
  minBeds: number;
  priceUsdMax: number;
  sort: SortKey;
}

const KINDS: PropertyKind[] = ["Penthouse", "Estate", "Villa", "Loft", "Townhouse", "Commission"];
const REGIONS = ["All", "Americas", "Europe", "Middle East", "Asia Pacific", "Africa"] as const;

// Rough USD conversion for price filter only (display still uses native currency)
const TO_USD: Record<Property["currency"], number> = {
  USD: 1,
  EUR: 1.08,
  GBP: 1.27,
  AED: 0.27,
  JPY: 0.0067,
};

const PRICE_TICKS = [3, 6, 10, 18, 30, 60, 100]; // millions

export function PropertiesFilter({ initial }: { initial: Property[] }) {
  const [filters, setFilters] = useState<FiltersState>({
    query: "",
    kinds: [],
    region: "All",
    minBeds: 0,
    priceUsdMax: 100,
    sort: "featured",
  });
  const [filterOpen, setFilterOpen] = useState(false);

  const filtered = useMemo(() => {
    let arr = initial.filter((p) => {
      const usd = p.price * TO_USD[p.currency];
      const usdM = usd / 1_000_000;
      if (filters.kinds.length && !filters.kinds.includes(p.kind)) return false;
      if (filters.region !== "All" && p.region !== filters.region) return false;
      if (filters.minBeds && p.bedrooms < filters.minBeds) return false;
      if (usdM > filters.priceUsdMax) return false;
      if (filters.query) {
        const q = filters.query.toLowerCase();
        const hay = `${p.name} ${p.city} ${p.country} ${p.architect} ${p.kind} ${p.ref}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    arr = [...arr].sort((a, b) => {
      const aUsd = a.price * TO_USD[a.currency];
      const bUsd = b.price * TO_USD[b.currency];
      switch (filters.sort) {
        case "price-asc": return aUsd - bUsd;
        case "price-desc": return bUsd - aUsd;
        case "sqft-desc": return b.sqft - a.sqft;
        case "year-desc": return b.year - a.year;
        default: return 0;
      }
    });

    return arr;
  }, [filters, initial]);

  const activeCount =
    (filters.kinds.length > 0 ? 1 : 0) +
    (filters.region !== "All" ? 1 : 0) +
    (filters.minBeds > 0 ? 1 : 0) +
    (filters.priceUsdMax < 100 ? 1 : 0) +
    (filters.query ? 1 : 0);

  function toggleKind(k: PropertyKind) {
    setFilters((f) => ({
      ...f,
      kinds: f.kinds.includes(k) ? f.kinds.filter((x) => x !== k) : [...f.kinds, k],
    }));
  }

  function reset() {
    setFilters({ query: "", kinds: [], region: "All", minBeds: 0, priceUsdMax: 100, sort: "featured" });
  }

  // Lock body scroll when filter sheet open
  useEffect(() => {
    if (filterOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
  }, [filterOpen]);

  return (
    <>
      {/* Filter bar */}
      <div className="sticky top-[78px] md:top-[88px] z-30 bg-paper -mx-6 md:-mx-12 px-6 md:px-12 py-4 border-y border-ink">
        <div className="mx-auto max-w-[1480px] flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="flex-1 min-w-[220px] flex items-center gap-2 border-b border-ink pb-1">
            <SearchIcon />
            <input
              value={filters.query}
              onChange={(e) => setFilters((f) => ({ ...f, query: e.target.value }))}
              placeholder="Search by city, architect, ref…"
              className="flex-1 bg-transparent outline-none text-[15px] placeholder:text-stone"
            />
            {filters.query && (
              <button
                onClick={() => setFilters((f) => ({ ...f, query: "" }))}
                className="text-stone hover:text-ink transition-colors"
                aria-label="Clear search"
              >
                <CloseIcon />
              </button>
            )}
          </div>

          {/* Filter trigger */}
          <button
            onClick={() => setFilterOpen(true)}
            className={cn(
              "raze-btn group inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] tracking-tight border border-ink transition-colors duration-300",
              activeCount > 0 ? "bg-ink text-paper" : "bg-paper text-ink hover:bg-ink hover:text-paper"
            )}
          >
            Filters
            {activeCount > 0 && (
              <span className="font-mono text-[10px] tracking-tight bg-vermillion text-paper rounded-full w-5 h-5 grid place-items-center">
                {activeCount}
              </span>
            )}
          </button>

          {/* Sort */}
          <div className="relative">
            <select
              value={filters.sort}
              onChange={(e) => setFilters((f) => ({ ...f, sort: e.target.value as SortKey }))}
              className="appearance-none bg-paper border border-ink rounded-full pl-4 pr-9 py-2 text-[13px] tracking-tight focus:bg-ink focus:text-paper transition-colors duration-300 cursor-pointer"
            >
              <option value="featured">Sort · Curator&apos;s order</option>
              <option value="price-desc">Price · Highest</option>
              <option value="price-asc">Price · Lowest</option>
              <option value="sqft-desc">Area · Largest</option>
              <option value="year-desc">Year · Newest build</option>
            </select>
            <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
              <ChevronIcon />
            </span>
          </div>

          {/* Result count */}
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone ml-auto">
            {filtered.length} of {initial.length}
          </span>
        </div>
      </div>

      {/* Active filter pills row */}
      {activeCount > 0 && (
        <div className="-mx-6 md:-mx-12 px-6 md:px-12 py-3 border-b border-ink/15 bg-paper-dark">
          <div className="mx-auto max-w-[1480px] flex flex-wrap items-center gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone mr-1">Active</span>
            {filters.kinds.map((k) => (
              <Pill key={k} onClear={() => toggleKind(k)}>{k}</Pill>
            ))}
            {filters.region !== "All" && (
              <Pill onClear={() => setFilters((f) => ({ ...f, region: "All" }))}>{filters.region}</Pill>
            )}
            {filters.minBeds > 0 && (
              <Pill onClear={() => setFilters((f) => ({ ...f, minBeds: 0 }))}>{filters.minBeds}+ bed</Pill>
            )}
            {filters.priceUsdMax < 100 && (
              <Pill onClear={() => setFilters((f) => ({ ...f, priceUsdMax: 100 }))}>≤ ${filters.priceUsdMax}M</Pill>
            )}
            {filters.query && (
              <Pill onClear={() => setFilters((f) => ({ ...f, query: "" }))}>&ldquo;{filters.query}&rdquo;</Pill>
            )}
            <button
              onClick={reset}
              className="ml-auto font-mono text-[11px] uppercase tracking-[0.18em] text-vermillion hover:text-ink transition-colors"
            >
              Clear all
            </button>
          </div>
        </div>
      )}

      {/* Results grid */}
      <div className="mx-auto max-w-[1480px] mt-12 md:mt-16">
        {filtered.length === 0 ? (
          <EmptyState onReset={reset} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12 md:gap-y-16">
            {filtered.map((p, i) => (
              <PropertyCard key={p.id} property={p} index={i} />
            ))}
          </div>
        )}
      </div>

      {/* Filter sheet */}
      <AnimatePresence>
        {filterOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setFilterOpen(false)}
              className="fixed inset-0 z-[70] bg-ink/55 backdrop-blur-md"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 32 }}
              className="fixed top-0 right-0 bottom-0 z-[80] w-full max-w-md bg-paper border-l border-ink overflow-y-auto"
            >
              <div className="sticky top-0 bg-paper border-b border-ink px-6 py-4 flex items-center justify-between">
                <span className="num-marker text-stone">Filter / Index</span>
                <button
                  onClick={() => setFilterOpen(false)}
                  className="grid place-items-center w-9 h-9 rounded-full border border-ink hover:bg-ink hover:text-paper transition-colors"
                  aria-label="Close filters"
                >
                  <CloseIcon />
                </button>
              </div>

              <div className="px-6 py-8 space-y-10">
                {/* Kind */}
                <div>
                  <p className="num-marker text-stone mb-4">Type</p>
                  <div className="flex flex-wrap gap-2">
                    {KINDS.map((k) => (
                      <button
                        key={k}
                        onClick={() => toggleKind(k)}
                        className={cn(
                          "raze-btn px-3 py-1.5 text-[13px] tracking-tight border border-ink rounded-full transition-colors duration-300",
                          filters.kinds.includes(k)
                            ? "bg-ink text-paper"
                            : "bg-paper text-ink hover:bg-ink/10"
                        )}
                      >
                        {k}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Region */}
                <div>
                  <p className="num-marker text-stone mb-4">Region</p>
                  <div className="flex flex-wrap gap-2">
                    {REGIONS.map((r) => (
                      <button
                        key={r}
                        onClick={() => setFilters((f) => ({ ...f, region: r }))}
                        className={cn(
                          "raze-btn px-3 py-1.5 text-[13px] tracking-tight border border-ink rounded-full transition-colors duration-300",
                          filters.region === r
                            ? "bg-ink text-paper"
                            : "bg-paper text-ink hover:bg-ink/10"
                        )}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Beds */}
                <div>
                  <p className="num-marker text-stone mb-4">Bedrooms · Minimum</p>
                  <div className="flex flex-wrap gap-2">
                    {[0, 2, 3, 4, 5, 6, 7].map((n) => (
                      <button
                        key={n}
                        onClick={() => setFilters((f) => ({ ...f, minBeds: n }))}
                        className={cn(
                          "raze-btn w-12 h-12 grid place-items-center text-[14px] font-mono border border-ink rounded-full transition-colors duration-300",
                          filters.minBeds === n
                            ? "bg-ink text-paper"
                            : "bg-paper text-ink hover:bg-ink/10"
                        )}
                      >
                        {n === 0 ? "Any" : `${n}+`}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price */}
                <div>
                  <div className="flex items-baseline justify-between mb-4">
                    <p className="num-marker text-stone">Price · Maximum (USD)</p>
                    <span className="font-mono text-[15px] text-ink">
                      {filters.priceUsdMax >= 100 ? "Unlimited" : `≤ $${filters.priceUsdMax}M`}
                    </span>
                  </div>

                  <input
                    type="range"
                    min={3}
                    max={100}
                    step={1}
                    value={filters.priceUsdMax}
                    onChange={(e) => setFilters((f) => ({ ...f, priceUsdMax: Number(e.target.value) }))}
                    className="w-full accent-vermillion"
                  />
                  <div className="mt-2 flex justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-stone">
                    {PRICE_TICKS.map((m) => (
                      <button
                        key={m}
                        onClick={() => setFilters((f) => ({ ...f, priceUsdMax: m }))}
                        className="hover:text-ink transition-colors"
                      >
                        ${m}M
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="sticky bottom-0 bg-paper border-t border-ink px-6 py-4 flex items-center gap-3">
                <button
                  onClick={reset}
                  className="raze-btn px-4 py-2.5 text-[13px] tracking-tight rounded-full border border-ink hover:bg-ink hover:text-paper transition-colors duration-300"
                >
                  Reset
                </button>
                <button
                  onClick={() => setFilterOpen(false)}
                  className="raze-btn flex-1 px-4 py-2.5 text-[13px] tracking-tight rounded-full bg-ink text-paper hover:bg-vermillion transition-colors duration-300"
                >
                  Show {filtered.length} {filtered.length === 1 ? "property" : "properties"}
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function Pill({ children, onClear }: { children: React.ReactNode; onClear: () => void }) {
  return (
    <span className="inline-flex items-center gap-2 bg-ink text-paper rounded-full pl-3 pr-1.5 py-1 text-[12px] tracking-tight">
      {children}
      <button
        onClick={onClear}
        className="grid place-items-center w-4 h-4 rounded-full bg-paper/15 hover:bg-paper/30 transition-colors"
        aria-label="Remove filter"
      >
        <svg width="8" height="8" viewBox="0 0 8 8" fill="none" stroke="currentColor" strokeWidth="1.4">
          <path d="M1.5 1.5L6.5 6.5M6.5 1.5L1.5 6.5" strokeLinecap="square" />
        </svg>
      </button>
    </span>
  );
}

function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="border border-ink p-12 md:p-20 text-center bg-paper-dark">
      <p className="num-marker text-stone mb-4">No matches</p>
      <h3 className="display-lg text-[clamp(2rem,4vw,3.4rem)] tracking-[-0.035em] leading-[0.96]">
        Nothing in the active book
        <br />
        <span className="editorial italic text-vermillion">fits those exact terms.</span>
      </h3>
      <p className="mt-6 text-ink/70 max-w-md mx-auto leading-relaxed">
        The mandate book is private and rotates weekly. Adjust the filters, or message your director — properties not yet in circulation may match.
      </p>
      <div className="mt-8 flex items-center justify-center gap-3">
        <button
          onClick={onReset}
          className="raze-btn px-5 py-2.5 text-[13px] rounded-full border border-ink hover:bg-ink hover:text-paper transition-colors"
        >
          Reset filters
        </button>
        <a
          href="/contact"
          className="raze-btn px-5 py-2.5 text-[13px] rounded-full bg-ink text-paper hover:bg-vermillion transition-colors"
        >
          Request the private list
        </a>
      </div>
    </div>
  );
}

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" className="text-stone">
      <circle cx="7" cy="7" r="5" />
      <path d="M11 11L14 14" strokeLinecap="square" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M2 2L11 11M11 2L2 11" strokeLinecap="square" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M2 4L5.5 7.5L9 4" strokeLinecap="square" />
    </svg>
  );
}
