"use client";

import { useState, useMemo } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

type Region = "Americas" | "Europe" | "Middle East" | "Asia Pacific" | "Africa";
type Tier = "City Centre" | "Architectural" | "Reserve / Architect-attributed";
type Condition = "Original" | "Restored" | "New";

const PSF_BASE: Record<Region, number> = {
  Americas: 2200,
  Europe: 2800,
  "Middle East": 3400,
  "Asia Pacific": 4200,
  Africa: 1100,
};

const TIER_MULT: Record<Tier, number> = {
  "City Centre": 1.0,
  "Architectural": 1.7,
  "Reserve / Architect-attributed": 2.6,
};

const CONDITION_MULT: Record<Condition, number> = {
  Original: 0.78,
  Restored: 1.0,
  New: 1.12,
};

export function ValuationCalculator() {
  const [region, setRegion] = useState<Region>("Europe");
  const [tier, setTier] = useState<Tier>("Architectural");
  const [condition, setCondition] = useState<Condition>("Restored");
  const [sqft, setSqft] = useState(4000);
  const [bedrooms, setBedrooms] = useState(4);
  const [outdoor, setOutdoor] = useState(false);
  const [waterfront, setWaterfront] = useState(false);

  const valuation = useMemo(() => {
    const base = PSF_BASE[region] * TIER_MULT[tier] * CONDITION_MULT[condition] * sqft;
    let adjusted = base;
    if (outdoor) adjusted *= 1.08;
    if (waterfront) adjusted *= 1.18;
    if (bedrooms >= 6) adjusted *= 1.05;
    return adjusted;
  }, [region, tier, condition, sqft, bedrooms, outdoor, waterfront]);

  const low = Math.round(valuation * 0.88);
  const high = Math.round(valuation * 1.14);
  const psf = Math.round(valuation / sqft);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
      {/* Inputs */}
      <div className="lg:col-span-7 border border-ink p-6 md:p-10 bg-paper">
        <fieldset>
          <legend className="num-marker text-stone mb-4">01 / Region</legend>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(PSF_BASE) as Region[]).map((r) => (
              <button
                key={r}
                onClick={() => setRegion(r)}
                className={cn(
                  "raze-btn px-4 py-2 text-[13px] tracking-tight border border-ink rounded-full transition-colors duration-300",
                  region === r ? "bg-ink text-paper" : "bg-paper hover:bg-ink/10"
                )}
              >
                {r}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-10">
          <legend className="num-marker text-stone mb-4">02 / Property Tier</legend>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-ink border border-ink">
            {(Object.keys(TIER_MULT) as Tier[]).map((t) => (
              <label
                key={t}
                className={cn(
                  "cursor-pointer p-4 transition-colors duration-300",
                  tier === t ? "bg-ink text-paper" : "bg-paper hover:bg-paper-dark"
                )}
              >
                <input
                  type="radio"
                  checked={tier === t}
                  onChange={() => setTier(t)}
                  className="sr-only"
                />
                <span className="block text-[13px] tracking-tight font-medium">{t}</span>
                <span className={cn("block font-mono text-[10px] uppercase tracking-[0.18em] mt-1", tier === t ? "text-paper/70" : "text-stone")}>
                  ×{TIER_MULT[t]}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-10">
          <legend className="num-marker text-stone mb-4">03 / Condition</legend>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(CONDITION_MULT) as Condition[]).map((c) => (
              <button
                key={c}
                onClick={() => setCondition(c)}
                className={cn(
                  "raze-btn px-4 py-2 text-[13px] tracking-tight border border-ink rounded-full transition-colors duration-300",
                  condition === c ? "bg-ink text-paper" : "bg-paper hover:bg-ink/10"
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-10">
          <div className="flex items-baseline justify-between mb-3">
            <legend className="num-marker text-stone">04 / Interior area</legend>
            <span className="font-mono text-[15px] text-ink">{sqft.toLocaleString()} sqft</span>
          </div>
          <input
            type="range"
            min={800}
            max={20000}
            step={100}
            value={sqft}
            onChange={(e) => setSqft(Number(e.target.value))}
            className="w-full accent-vermillion"
          />
          <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-stone mt-1">
            <span>800</span><span>5K</span><span>10K</span><span>15K</span><span>20K</span>
          </div>
        </fieldset>

        <fieldset className="mt-10">
          <div className="flex items-baseline justify-between mb-3">
            <legend className="num-marker text-stone">05 / Bedrooms</legend>
            <span className="font-mono text-[15px] text-ink">{bedrooms}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {[2, 3, 4, 5, 6, 7, 8].map((n) => (
              <button
                key={n}
                onClick={() => setBedrooms(n)}
                className={cn(
                  "raze-btn w-12 h-12 grid place-items-center text-[14px] font-mono border border-ink rounded-full transition-colors duration-300",
                  bedrooms === n ? "bg-ink text-paper" : "bg-paper hover:bg-ink/10"
                )}
              >
                {n}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-10">
          <legend className="num-marker text-stone mb-4">06 / Adjustments</legend>
          <div className="space-y-2">
            <Toggle
              label="Significant outdoor (terrace, garden, courtyard) +8%"
              checked={outdoor}
              onChange={setOutdoor}
            />
            <Toggle
              label="Waterfront, oceanfront, or significant view +18%"
              checked={waterfront}
              onChange={setWaterfront}
            />
          </div>
        </fieldset>
      </div>

      {/* Output */}
      <aside className="lg:col-span-5 lg:sticky lg:top-32 self-start">
        <div className="border border-ink bg-ink text-paper p-8 md:p-10 relative overflow-hidden">
          <div className="paper-grain opacity-[0.04]" aria-hidden="true" />
          <div className="relative">
            <p className="num-marker text-paper/55 mb-3">Indicative valuation · USD</p>
            <motion.div
              key={`${low}-${high}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as const }}
            >
              <p className="display-xl text-paper leading-[0.86] tracking-[-0.045em]" style={{ fontSize: "clamp(2rem, 4vw, 3.4rem)" }}>
                ${(low / 1_000_000).toFixed(2)}M
                <span className="text-vermillion editorial italic mx-2" style={{ fontSize: "0.7em" }}>—</span>
                ${(high / 1_000_000).toFixed(2)}M
              </p>
            </motion.div>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-paper/65">
              Mid-point ≈ ${(valuation / 1_000_000).toFixed(2)}M · ≈ ${psf.toLocaleString()} per sqft
            </p>
          </div>

          <div className="mt-8 border-t border-paper/15 pt-6 grid grid-cols-2 gap-4">
            <Stat label="Region" value={region} />
            <Stat label="Tier" value={tier} />
            <Stat label="Condition" value={condition} />
            <Stat label="Beds" value={String(bedrooms)} />
          </div>

          <div className="mt-8 pt-6 border-t border-paper/15">
            <p className="text-paper/75 text-sm leading-relaxed">
              This figure is indicative only. RAZE valuations are produced on-site by a regional director, with structural review and authorship genealogy compiled before circulation. The published value may differ materially.
            </p>
            <a
              href="/contact?intent=valuation"
              className="raze-btn group mt-5 inline-flex items-center justify-between gap-3 rounded-full bg-vermillion text-paper pl-5 pr-2 py-2.5 text-[13px] tracking-tight w-full hover:bg-paper hover:text-ink transition-colors"
            >
              Request a true valuation
              <span className="grid place-items-center w-7 h-7 rounded-full bg-paper/15 group-hover:translate-x-0.5 transition-transform">
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="1.4">
                  <path d="M3.5 9.5L9.5 3.5" strokeLinecap="square" />
                  <path d="M4.5 3.5H9.5V8.5" strokeLinecap="square" />
                </svg>
              </span>
            </a>
          </div>
        </div>
      </aside>
    </div>
  );
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={cn(
        "w-full flex items-center gap-4 p-3 border border-ink rounded-full transition-colors text-left text-sm",
        checked ? "bg-ink text-paper" : "bg-paper hover:bg-paper-dark"
      )}
    >
      <span className={cn("relative w-10 h-5 rounded-full border border-current transition-colors", checked ? "bg-vermillion border-vermillion" : "bg-transparent")}>
        <span
          className={cn(
            "absolute top-0.5 left-0.5 w-4 h-4 rounded-full transition-transform",
            checked ? "translate-x-5 bg-paper" : "translate-x-0 bg-ink"
          )}
        />
      </span>
      <span className="flex-1">{label}</span>
    </button>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-paper/55">{label}</span>
      <span className="block text-[14px] tracking-tight text-paper truncate">{value}</span>
    </div>
  );
}
