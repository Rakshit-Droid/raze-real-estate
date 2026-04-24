"use client";

import { useState, useMemo } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

type Currency = "USD" | "EUR" | "GBP" | "AED";
const SYMBOLS: Record<Currency, string> = { USD: "$", EUR: "€", GBP: "£", AED: "AED " };

export function MortgageCalculator() {
  const [currency, setCurrency] = useState<Currency>("USD");
  const [purchase, setPurchase] = useState(8_000_000);
  const [downPct, setDownPct] = useState(35);
  const [rate, setRate] = useState(5.4);
  const [years, setYears] = useState(25);

  const { monthly, totalInterest, totalPaid, principal, downAmount } = useMemo(() => {
    const downAmount = (downPct / 100) * purchase;
    const principal = purchase - downAmount;
    const monthlyRate = rate / 100 / 12;
    const months = years * 12;
    let monthly = 0;
    if (monthlyRate === 0) {
      monthly = principal / months;
    } else {
      monthly = (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months));
    }
    const totalPaid = monthly * months;
    const totalInterest = totalPaid - principal;
    return { monthly, totalInterest, totalPaid, principal, downAmount };
  }, [purchase, downPct, rate, years]);

  const fmt = (n: number, decimals = 0) => {
    if (n >= 1_000_000) return `${SYMBOLS[currency]}${(n / 1_000_000).toFixed(2)}M`;
    if (n >= 1_000) return `${SYMBOLS[currency]}${(n / 1_000).toFixed(decimals === 0 ? 0 : decimals)}K`;
    return `${SYMBOLS[currency]}${n.toLocaleString("en-US", { maximumFractionDigits: decimals })}`;
  };

  const fmtFull = (n: number) =>
    `${SYMBOLS[currency]}${Math.round(n).toLocaleString("en-US")}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
      {/* Inputs */}
      <div className="lg:col-span-7 border border-ink p-6 md:p-10 bg-paper">
        <fieldset>
          <legend className="num-marker text-stone mb-4">01 / Currency</legend>
          <div className="flex flex-wrap gap-2">
            {(["USD", "EUR", "GBP", "AED"] as Currency[]).map((c) => (
              <button
                key={c}
                onClick={() => setCurrency(c)}
                className={cn(
                  "raze-btn w-12 h-12 grid place-items-center text-[12px] font-mono border border-ink rounded-full transition-colors duration-300",
                  currency === c ? "bg-ink text-paper" : "bg-paper hover:bg-ink/10"
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-10">
          <div className="flex items-baseline justify-between mb-3">
            <legend className="num-marker text-stone">02 / Purchase price</legend>
            <span className="font-mono text-[18px] text-ink">{fmt(purchase)}</span>
          </div>
          <input
            type="range"
            min={1_000_000}
            max={50_000_000}
            step={100_000}
            value={purchase}
            onChange={(e) => setPurchase(Number(e.target.value))}
            className="w-full accent-vermillion"
          />
          <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-stone mt-1">
            <span>{SYMBOLS[currency]}1M</span><span>10M</span><span>20M</span><span>30M</span><span>50M</span>
          </div>
        </fieldset>

        <fieldset className="mt-10">
          <div className="flex items-baseline justify-between mb-3">
            <legend className="num-marker text-stone">03 / Down payment</legend>
            <span className="font-mono text-[15px] text-ink">{downPct}% · {fmt(downAmount)}</span>
          </div>
          <input
            type="range"
            min={20}
            max={100}
            step={1}
            value={downPct}
            onChange={(e) => setDownPct(Number(e.target.value))}
            className="w-full accent-vermillion"
          />
          <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-stone mt-1">
            <span>20%</span><span>40%</span><span>60%</span><span>80%</span><span>100%</span>
          </div>
        </fieldset>

        <fieldset className="mt-10">
          <div className="flex items-baseline justify-between mb-3">
            <legend className="num-marker text-stone">04 / Interest rate (APR)</legend>
            <span className="font-mono text-[15px] text-ink">{rate.toFixed(2)}%</span>
          </div>
          <input
            type="range"
            min={2}
            max={9}
            step={0.05}
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="w-full accent-vermillion"
          />
          <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-stone mt-1">
            <span>2.0%</span><span>4.0%</span><span>6.0%</span><span>9.0%</span>
          </div>
        </fieldset>

        <fieldset className="mt-10">
          <div className="flex items-baseline justify-between mb-3">
            <legend className="num-marker text-stone">05 / Term</legend>
            <span className="font-mono text-[15px] text-ink">{years} years</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {[10, 15, 20, 25, 30].map((n) => (
              <button
                key={n}
                onClick={() => setYears(n)}
                className={cn(
                  "raze-btn w-14 h-12 grid place-items-center text-[14px] font-mono border border-ink rounded-full transition-colors duration-300",
                  years === n ? "bg-ink text-paper" : "bg-paper hover:bg-ink/10"
                )}
              >
                {n}y
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      {/* Output */}
      <aside className="lg:col-span-5 lg:sticky lg:top-32 self-start">
        <div className="border border-ink bg-ink text-paper p-8 md:p-10 relative overflow-hidden">
          <div className="paper-grain opacity-[0.04]" aria-hidden="true" />
          <div className="relative">
            <p className="num-marker text-paper/55 mb-3">Monthly payment</p>
            <motion.div
              key={monthly.toFixed(0)}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as const }}
            >
              <p
                className="display-xl text-paper leading-[0.86] tracking-[-0.045em]"
                style={{ fontSize: "clamp(2.4rem, 5vw, 4.4rem)" }}
              >
                {fmtFull(monthly)}
              </p>
            </motion.div>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-paper/65">
              over {years} years · principal {fmt(principal)}
            </p>
          </div>

          <div className="mt-8 border-t border-paper/15 pt-6 grid grid-cols-2 gap-4">
            <Stat label="Down" value={fmt(downAmount)} sub={`${downPct}%`} />
            <Stat label="Loan" value={fmt(principal)} sub="financed" />
            <Stat label="Total interest" value={fmt(totalInterest)} sub="over term" />
            <Stat label="Total paid" value={fmt(totalPaid)} sub="incl. interest" />
          </div>

          {/* Visual ratio bar */}
          <div className="mt-8 pt-6 border-t border-paper/15">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/55 mb-3">
              Principal vs Interest paid
            </p>
            <div className="h-3 flex border border-paper/30 overflow-hidden">
              <div
                className="bg-paper"
                style={{ width: `${(principal / totalPaid) * 100}%` }}
              />
              <div
                className="bg-vermillion"
                style={{ width: `${(totalInterest / totalPaid) * 100}%` }}
              />
            </div>
            <div className="flex justify-between mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-paper/65">
              <span>● Principal</span>
              <span className="text-vermillion">● Interest</span>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-paper/15">
            <p className="text-paper/75 text-sm leading-relaxed">
              Indicative figure. Cross-jurisdictional financing for architect-attributed residences typically requires bespoke arrangement. RAZE introduces principals to the appropriate private bank for the region.
            </p>
            <a
              href="/contact?intent=mortgage"
              className="raze-btn group mt-5 inline-flex items-center justify-between gap-3 rounded-full bg-vermillion text-paper pl-5 pr-2 py-2.5 text-[13px] tracking-tight w-full hover:bg-paper hover:text-ink transition-colors"
            >
              Discuss financing options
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

function Stat({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div>
      <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-paper/55">{label}</span>
      <span className="block text-[16px] tracking-tight text-paper">{value}</span>
      <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-paper/45 mt-0.5">{sub}</span>
    </div>
  );
}
