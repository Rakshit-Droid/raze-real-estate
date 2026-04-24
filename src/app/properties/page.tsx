import { PROPERTIES, STATS } from "@/lib/data";
import { PropertiesFilter } from "@/components/properties/properties-filter";
import { Reveal } from "@/components/scroll-reveal";

export const metadata = {
  title: "Properties — RAZE",
  description:
    "The RAZE active mandate book. Architect-attributed penthouses, estates, and architectural commissions from 38 cities.",
};

export default function PropertiesPage() {
  return (
    <section className="relative px-6 md:px-12 pt-32 md:pt-40 pb-24 md:pb-36 min-h-[100dvh]">
      <div className="mx-auto max-w-[1480px]">
        {/* Header */}
        <header className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-end mb-12 md:mb-16">
          <div className="md:col-span-8">
            <Reveal>
              <p className="num-marker text-stone mb-5">The Mandate Book · Q2 2026</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h1
                className="display-xl text-ink leading-[0.86] tracking-[-0.045em]"
                style={{ fontSize: "clamp(2.8rem, 9vw, 8.4rem)" }}
              >
                Properties.
                <br />
                <span className="editorial italic text-vermillion" style={{ fontSize: "0.92em" }}>
                  Currently mandated.
                </span>
              </h1>
            </Reveal>
          </div>
          <div className="md:col-span-4 md:pl-8 md:border-l md:border-ink/15 flex flex-col gap-3">
            <Reveal delay={0.1}>
              <p className="text-base text-ink/75 leading-relaxed">
                The full active book sits at {STATS.activeListings} mandates across {STATS.cities} cities. The {PROPERTIES.length} properties below are publicly disclosable — the remainder circulate privately to qualified principals.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone">
                {PROPERTIES.length} of {STATS.activeListings} disclosable · updated weekly
              </div>
            </Reveal>
          </div>
        </header>

        <PropertiesFilter initial={PROPERTIES} />
      </div>
    </section>
  );
}
