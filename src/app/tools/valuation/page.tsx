import { ValuationCalculator } from "@/components/tools/valuation-calculator";
import { Reveal } from "@/components/scroll-reveal";

export const metadata = {
  title: "Valuation Calculator — RAZE",
  description:
    "Indicative valuation for an architect-attributed residence. Built on per-region per-square-foot benchmarks from RAZE-tracked transactions.",
};

export default function ValuationPage() {
  return (
    <article className="relative pt-28 md:pt-36 pb-24 md:pb-36 px-6 md:px-12">
      <div className="mx-auto max-w-[1480px]">
        <header className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-end mb-12 md:mb-16">
          <div className="md:col-span-9">
            <Reveal>
              <p className="num-marker text-stone mb-5">Tools / 01 · Valuation</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h1
                className="display-xl text-ink leading-[0.86] tracking-[-0.045em]"
                style={{ fontSize: "clamp(2.6rem, 8vw, 8rem)" }}
              >
                Indicative
                <br />
                <span className="editorial italic text-vermillion">valuation.</span>
              </h1>
            </Reveal>
          </div>
          <div className="md:col-span-3 md:pl-8 md:border-l md:border-ink/15">
            <Reveal delay={0.1}>
              <p className="text-ink/75 leading-relaxed">
                A first-pass figure built on per-region per-square-foot benchmarks from RAZE-tracked architect-attributed transactions, 2009–2026.
              </p>
            </Reveal>
          </div>
        </header>

        <Reveal delay={0.15}>
          <ValuationCalculator />
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <Note num="01" title="Indicative only">
              The figure produced here is a first-pass estimate. It does not account for authorship, restoration history, view, lot, or specific submarket dynamics.
            </Note>
            <Note num="02" title="Method">
              Per-region PSF benchmarks are derived from RAZE-tracked closed transactions on architect-attributed residences from 2009 to Q1 2026. Multipliers are interval-based, not parametric.
            </Note>
            <Note num="03" title="A true valuation">
              RAZE valuations are conducted on-site by a regional director, with structural review, authorship genealogy, and a closed-record inventory. Typically delivered within fourteen days. By referral.
            </Note>
          </div>
        </Reveal>
      </div>
    </article>
  );
}

function Note({ num, title, children }: { num: string; title: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-ink pt-5">
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone mb-2">Note · {num}</p>
      <h3 className="text-base md:text-lg font-medium tracking-tight mb-2">{title}</h3>
      <p className="text-[14px] text-ink/75 leading-relaxed">{children}</p>
    </div>
  );
}
