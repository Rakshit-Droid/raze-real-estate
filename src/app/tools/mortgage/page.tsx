import { MortgageCalculator } from "@/components/tools/mortgage-calculator";
import { Reveal } from "@/components/scroll-reveal";

export const metadata = {
  title: "Mortgage Estimator — RAZE",
  description:
    "Indicative monthly payment for an architect-attributed residence. Cross-jurisdictional financing arranged via partner private banks.",
};

export default function MortgagePage() {
  return (
    <article className="relative pt-28 md:pt-36 pb-24 md:pb-36 px-6 md:px-12">
      <div className="mx-auto max-w-[1480px]">
        <header className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-end mb-12 md:mb-16">
          <div className="md:col-span-9">
            <Reveal>
              <p className="num-marker text-stone mb-5">Tools / 02 · Mortgage</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h1
                className="display-xl text-ink leading-[0.86] tracking-[-0.045em]"
                style={{ fontSize: "clamp(2.6rem, 8vw, 8rem)" }}
              >
                Financing
                <br />
                <span className="editorial italic text-vermillion">estimator.</span>
              </h1>
            </Reveal>
          </div>
          <div className="md:col-span-3 md:pl-8 md:border-l md:border-ink/15">
            <Reveal delay={0.1}>
              <p className="text-ink/75 leading-relaxed">
                A first-pass figure for monthly servicing. Cross-jurisdictional financing of architect-attributed residences is typically arranged bespoke.
              </p>
            </Reveal>
          </div>
        </header>

        <Reveal delay={0.15}>
          <MortgageCalculator />
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <Note num="01" title="Method">
              Standard amortization calculation. Monthly payment = P × r / (1 − (1+r)^-n), where P is principal, r the monthly rate, n the term in months.
            </Note>
            <Note num="02" title="Reality">
              Cross-jurisdictional financing for architect-attributed residences typically requires private-banking arrangement. Rates and structures vary materially by region, currency, and principal profile.
            </Note>
            <Note num="03" title="Introductions">
              RAZE introduces principals to the appropriate private bank or family office credit desk for the region of the property. We do not bill for introductions.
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
