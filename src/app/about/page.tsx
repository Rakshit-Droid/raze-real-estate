import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/scroll-reveal";
import { Cta } from "@/components/cta-button";
import { Marquee } from "@/components/marquee";
import { STATS } from "@/lib/data";

export const metadata = {
  title: "About — RAZE",
  description:
    "Founded in Amsterdam in 2009, RAZE represents architect-attributed residences via a private 14-director circulation across 38 cities.",
};

const TIMELINE = [
  { year: "2009", note: "Founded in Amsterdam by Anouk Vermeer and Marc Aldama. Initial mandate: a single Aldo van Eyck residence in Loenen." },
  { year: "2011", note: "First Manhattan office (Bond Street). Doctrine of architect-attributed-only formalized." },
  { year: "2014", note: "Tokyo office opened, first cross-Pacific mandate (Kengo Kuma)." },
  { year: "2017", note: "Quarterly Dispatch first published. 8,400 subscribers by Q4 2025." },
  { year: "2019", note: "Tenth-anniversary monograph published, Hatje Cantz. 38 architectural residences documented." },
  { year: "2022", note: "Crossed €1B closed volume in a single calendar year. Lisbon office opened." },
  { year: "2024", note: "First reserve-unit mandate program with Foster + Partners (Dubai)." },
  { year: "2026", note: "Active mandate book at 147 properties. 26 directors. 38 cities. 24 countries." },
];

const PRINCIPLES = [
  {
    num: "I",
    title: "Architect-attributed only",
    body: "Every property RAZE represents is the documented work of an identified architecture practice — built, restored, or commissioned. No portfolio, no flips, no anonymous resales. If the building has no name on its drawings, we do not represent it.",
  },
  {
    num: "II",
    title: "Private circulation",
    body: "RAZE does not list publicly. Every property is circulated via the 14-director regional network across 38 cities, in 11 languages. Properties never appear on real estate portals. They never appear in print advertising. They are circulated, viewed, and transacted privately.",
  },
  {
    num: "III",
    title: "Single mandate",
    body: "One director per property. One director per buyer. The relationship continues after the closing. Many of our directors continue to manage the residences they sold, on behalf of their original buyers, decades later.",
  },
  {
    num: "IV",
    title: "Editorial standard",
    body: "Every dossier is produced to a publishable monograph standard — the same quality the building's architect would expect of a book documenting their work. The dossier is the deliverable; the closing follows from it.",
  },
  {
    num: "V",
    title: "Studio referral",
    body: "New properties enter the mandate book by studio referral or by direct request from the principal. RAZE does not solicit listings. The architects we have worked with bring their next finished work to us.",
  },
  {
    num: "VI",
    title: "Diligence-complete",
    body: "Every dossier includes a structural review, a restoration record (where applicable), a complete authorship genealogy, and a closed-record inventory. Diligence happens before the dossier is published — never after the offer.",
  },
];

const PRESS = [
  { name: "T Magazine", year: "2025" },
  { name: "Apollo", year: "2024" },
  { name: "Wallpaper*", year: "2024" },
  { name: "How To Spend It", year: "2023" },
  { name: "Cabana", year: "2023" },
  { name: "Architectural Record", year: "2022" },
  { name: "Domus", year: "2022" },
  { name: "Casa Vogue", year: "2021" },
];

export default function AboutPage() {
  return (
    <article className="relative pt-28 md:pt-36 pb-24 md:pb-36">
      {/* HERO */}
      <header className="px-6 md:px-12">
        <div className="mx-auto max-w-[1480px] grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
          <div className="md:col-span-9">
            <Reveal>
              <p className="num-marker text-stone mb-5">About / Founded MMIX</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h1
                className="display-xl text-ink leading-[0.86] tracking-[-0.045em]"
                style={{ fontSize: "clamp(2.8rem, 11vw, 12rem)" }}
              >
                A small office,
                <br />
                <span className="editorial italic text-vermillion">working slowly,</span>
                <br />
                on serious work.
              </h1>
            </Reveal>
          </div>
        </div>
      </header>

      {/* INTRO TWO-COL */}
      <section className="mt-16 md:mt-24 px-6 md:px-12">
        <div className="mx-auto max-w-[1480px] grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          <div className="md:col-span-1 md:col-start-2">
            <Reveal>
              <p className="num-marker text-vermillion">I.</p>
            </Reveal>
          </div>
          <div className="md:col-span-9">
            <Reveal>
              <p className="text-[18px] md:text-[22px] text-ink leading-relaxed font-light max-w-3xl">
                RAZE was founded in Amsterdam in 2009 by Anouk Vermeer and Marc Aldama, a former architect and a former curator, on a single discipline: every residence we represent must, in some demonstrable way, be the work of an identified architect. We do not represent generic portfolio property. We do not flip. We do not transact anonymously.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-[15px] md:text-base text-ink/80 leading-relaxed max-w-3xl">
                Seventeen years later, the office is still small. Twenty-six directors across fourteen offices. The mandate book sits at one hundred and forty-seven properties this quarter. We turn down more than we accept.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* HERO IMAGE */}
      <section className="mt-16 md:mt-24 px-6 md:px-12">
        <div className="mx-auto max-w-[1480px] relative aspect-[16/8] border border-ink overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1600585152915-d208bec867a1?auto=format&fit=crop&w=2000&q=85"
            alt="RAZE — current Mediterranean mandate"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute bottom-3 left-3 md:bottom-4 md:left-4 font-mono text-[10px] uppercase tracking-[0.18em] bg-paper text-ink px-2 py-1 border border-ink">
            Current — Mediterranean / Active mandate
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="mt-16 md:mt-24 px-6 md:px-12">
        <div className="mx-auto max-w-[1480px] grid grid-cols-2 md:grid-cols-6 gap-px bg-ink border border-ink">
          <BigStat label="Founded" value="2009" sub="Amsterdam" />
          <BigStat label="Offices" value="14" sub="cities" />
          <BigStat label="Directors" value={String(STATS.agents)} sub="across regions" />
          <BigStat label="Active Book" value={String(STATS.activeListings)} sub="mandates" />
          <BigStat label="Closed Volume" value={STATS.closedVolume} sub="since 2009" />
          <BigStat label="Languages" value="14" sub="conversational" />
        </div>
      </section>

      {/* DOCTRINE */}
      <section className="mt-24 md:mt-36 px-6 md:px-12 bg-ink text-paper py-24 md:py-36 -mx-6 md:-mx-12 relative">
        <div className="paper-grain opacity-[0.04]" aria-hidden="true" />
        <div className="mx-auto max-w-[1480px] relative">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-end mb-16">
            <div className="md:col-span-7">
              <Reveal>
                <p className="num-marker text-paper/55 mb-5">II · The Doctrine</p>
              </Reveal>
              <Reveal delay={0.05}>
                <h2
                  className="display-xl text-paper leading-[0.88] tracking-[-0.045em]"
                  style={{ fontSize: "clamp(2.4rem, 7vw, 6.8rem)" }}
                >
                  Six principles.
                  <br />
                  <span className="editorial italic text-vermillion">Unchanged since 2009.</span>
                </h2>
              </Reveal>
            </div>
            <div className="md:col-span-5 md:pl-8 md:border-l md:border-paper/15">
              <Reveal delay={0.1}>
                <p className="text-paper/75 leading-relaxed">
                  The principles below were drafted at the founding meeting in Amsterdam in October 2009. They have been edited four times since. Removed: nothing. Added: nothing. Reworded: only for clarity.
                </p>
              </Reveal>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-paper/15">
            {PRINCIPLES.map((p, i) => (
              <Reveal key={p.num} delay={i * 0.05}>
                <div className="bg-ink-soft p-8 md:p-10 group hover:bg-vermillion transition-colors duration-500 ease-rubber min-h-[260px] flex flex-col">
                  <div className="flex items-baseline justify-between mb-5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/55 group-hover:text-paper">
                      Principle / {p.num}
                    </span>
                  </div>
                  <h3 className="display-lg text-paper text-[clamp(1.4rem,2.4vw,1.9rem)] tracking-[-0.035em] leading-[0.96] mb-4">
                    {p.title}
                  </h3>
                  <p className="text-paper/80 group-hover:text-paper/95 text-[14px] md:text-[15px] leading-relaxed mt-auto">
                    {p.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="mt-24 md:mt-36 px-6 md:px-12">
        <div className="mx-auto max-w-[1480px]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-end mb-12 md:mb-16">
            <div className="md:col-span-7">
              <Reveal>
                <p className="num-marker text-stone mb-5">III · Office History</p>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="display-lg text-[clamp(2.4rem,5.5vw,4.6rem)] tracking-[-0.038em] leading-[0.94]">
                  Seventeen years.
                  <br />
                  <span className="editorial italic text-vermillion">Eight intervals.</span>
                </h2>
              </Reveal>
            </div>
            <div className="md:col-span-5 md:pl-8 md:border-l md:border-ink/15">
              <Reveal delay={0.1}>
                <p className="text-ink/70 leading-relaxed">
                  An abbreviated office history — moments selected for what they changed about how RAZE works, not what they sold.
                </p>
              </Reveal>
            </div>
          </div>

          <ol className="border-t border-ink">
            {TIMELINE.map((entry, i) => (
              <Reveal key={entry.year} delay={i * 0.04}>
                <li className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-6 md:py-8 border-b border-ink/15 group hover:bg-paper-dark transition-colors duration-300">
                  <div className="md:col-span-2">
                    <span
                      className="display-lg text-ink leading-none block"
                      style={{ fontSize: "clamp(2rem, 3.4vw, 3.2rem)" }}
                    >
                      {entry.year}
                    </span>
                  </div>
                  <div className="md:col-span-9 md:col-start-4 flex items-center">
                    <p className="text-[15px] md:text-[17px] text-ink/85 leading-relaxed max-w-3xl">
                      {entry.note}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* PRESS */}
      <section className="mt-20 md:mt-32 px-6 md:px-12">
        <div className="mx-auto max-w-[1480px] border-y border-ink py-10">
          <Reveal>
            <p className="num-marker text-stone mb-6 text-center">Press / Selected Coverage</p>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-x-6 gap-y-4 items-center justify-items-center">
            {PRESS.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.04}>
                <div className="text-center">
                  <span className="block text-base md:text-lg font-medium tracking-tight">{p.name}</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone">{p.year}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* MARQUEE QUOTE */}
      <section className="mt-20 md:mt-32 -mx-6 md:-mx-12 border-y border-ink py-4 md:py-6 bg-paper-dark overflow-hidden">
        <Marquee
          items={[
            "A small office working slowly on serious work",
            "Architect-attributed only since 2009",
            "We do not list publicly — we circulate",
            "Single mandate, single director, single relationship",
          ]}
          className="display-lg italic text-[clamp(1.6rem,3.5vw,2.8rem)] tracking-tight"
          pace="slow"
        />
      </section>

      {/* CTA */}
      <section className="mt-20 md:mt-32 px-6 md:px-12">
        <div className="mx-auto max-w-[1480px] grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-end">
          <div className="md:col-span-8">
            <Reveal>
              <h2
                className="display-xl text-ink leading-[0.86] tracking-[-0.045em]"
                style={{ fontSize: "clamp(2.6rem, 7vw, 7rem)" }}
              >
                Speak to a director.
                <br />
                <span className="editorial italic text-vermillion">Once is usually enough.</span>
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-4 md:pl-8 md:border-l md:border-ink/15 flex flex-col gap-4">
            <Reveal delay={0.1}>
              <p className="text-ink/75 leading-relaxed">
                Our directors take fewer than two new principal relationships per quarter. The conversation is unhurried. The first meeting is by phone or at our office in your nearest city.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <Cta href="/contact" size="lg">Begin a conversation</Cta>
            </Reveal>
            <Reveal delay={0.25}>
              <Link
                href="/agents"
                className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone hover:text-vermillion transition-colors mt-1"
              >
                ↳ Or browse all 26 directors
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </article>
  );
}

function BigStat({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="bg-paper p-5 md:p-7 flex flex-col gap-2 min-h-[120px]">
      <span className="num-marker text-stone">{label}</span>
      <span
        className="display-lg text-ink leading-none mt-auto"
        style={{ fontSize: "clamp(2rem, 3vw, 3rem)" }}
      >
        {value}
      </span>
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone">{sub}</span>
    </div>
  );
}
