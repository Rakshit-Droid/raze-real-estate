import Image from "next/image";
import Link from "next/link";
import { HomeHero } from "@/components/home/hero";
import { FeaturedBento } from "@/components/home/featured-bento";
import { AgentsWall } from "@/components/home/agents-wall";
import { Marquee } from "@/components/marquee";
import { Reveal } from "@/components/scroll-reveal";
import { SectionHeader } from "@/components/section-header";
import { Cta } from "@/components/cta-button";
import { JOURNAL, CITIES } from "@/lib/data";

const SERVICES = [
  {
    index: "01",
    title: "Buy",
    description:
      "Single-mandate representation. Architect-attributed, diligence-complete, never circulated. Your director will know the building's drawings and the seller personally.",
    bullets: ["Off-market dossiers", "Architect-attributed only", "Bid strategy", "Structural diligence"],
    href: "/services#buy",
  },
  {
    index: "02",
    title: "Sell",
    description:
      "We do not list publicly. Properties are placed via a 14-director circulation across qualified principals across 38 cities, in 11 languages.",
    bullets: ["Private circulation", "Editorial dossier", "Closed transaction record", "Architect supervision"],
    href: "/services#sell",
  },
  {
    index: "03",
    title: "Rent",
    description:
      "Long-stay residential leases on furnished architect-attributed properties. From three months. Concierge included. Restoration archive available on request.",
    bullets: ["3 month minimum", "Furnished only", "Concierge included", "Studio archive"],
    href: "/services#rent",
  },
  {
    index: "04",
    title: "Manage",
    description:
      "Full estate management for clients holding multiple architectural residences across regions. Staff, security, maintenance, and a single quarterly report.",
    bullets: ["Multi-residence", "Cross-jurisdictional", "Staff & security", "Quarterly report"],
    href: "/services#manage",
  },
];

export default function Home() {
  return (
    <>
      <HomeHero />

      {/* CITIES MARQUEE */}
      <section className="relative border-y border-ink bg-paper-dark py-4 md:py-5 overflow-hidden">
        <Marquee
          items={CITIES}
          className="display-lg text-[clamp(2rem,5vw,4rem)] tracking-[-0.04em] text-ink"
          pace="slow"
        />
      </section>

      {/* FEATURED LISTINGS */}
      <section className="relative px-6 md:px-12 py-24 md:py-36">
        <div className="mx-auto max-w-[1480px]">
          <SectionHeader
            index="II"
            eyebrow="Currently Mandated"
            title={
              <>
                A small index of the world&apos;s
                <br className="hidden md:inline" />
                <span className="editorial italic text-vermillion"> most considered</span> residences.
              </>
            }
            body="A rotating selection from the active mandate book. The full list is private and circulated to qualified principals only."
            meta={<>Updated weekly · Q2 2026 · 5 of 147</>}
          />
          <Reveal delay={0.1} className="mt-12 md:mt-16">
            <FeaturedBento />
          </Reveal>
          <Reveal delay={0.15} className="mt-10 flex justify-center">
            <Cta href="/properties" size="lg" variant="outline">
              Browse the full mandate book
            </Cta>
          </Reveal>
        </div>
      </section>

      {/* PHILOSOPHY EDITORIAL */}
      <PhilosophySection />

      {/* SERVICES */}
      <section className="relative px-6 md:px-12 py-24 md:py-36 bg-paper-dark">
        <div className="mx-auto max-w-[1480px]">
          <SectionHeader
            index="IV"
            eyebrow="Practice / Four Disciplines"
            title={
              <>
                Four practices,
                <br className="hidden md:inline" />
                one standard.
              </>
            }
            body="RAZE operates as four named disciplines under a single editorial standard. Every service is delivered by a director who has lived in or commissioned similar work themselves."
          />

          <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-px bg-ink border border-ink">
            {SERVICES.map((service, i) => (
              <Reveal key={service.title} delay={i * 0.07}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* AGENTS WALL */}
      <section className="relative px-6 md:px-12 py-24 md:py-36">
        <div className="mx-auto max-w-[1480px]">
          <SectionHeader
            index="V"
            eyebrow="Directors / Eight Cities"
            title={
              <>
                Represented by directors
                <br className="hidden md:inline" />
                who have been there.
              </>
            }
            body="Each region has a single named director. They live in the city they represent — or in one near it. They speak the languages buyers ask about. They've toured the property."
          />

          <div className="mt-12 md:mt-16">
            <AgentsWall />
          </div>

          <Reveal delay={0.15} className="mt-10 flex justify-center">
            <Cta href="/agents" size="lg" variant="outline">
              All 26 directors
            </Cta>
          </Reveal>
        </div>
      </section>

      {/* JOURNAL */}
      <section className="relative px-6 md:px-12 py-24 md:py-36 bg-ink text-paper">
        <div className="paper-grain opacity-[0.04]" aria-hidden="true" />
        <div className="mx-auto max-w-[1480px] relative">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-end mb-12 md:mb-16">
            <div className="md:col-span-7">
              <p className="num-marker text-paper/55 mb-5">VI · The Dispatch / Journal</p>
              <h2 className="display-lg text-[clamp(2.4rem,6vw,5rem)] tracking-[-0.038em] leading-[0.94] text-paper">
                Notes from the office.{" "}
                <span className="editorial italic text-vermillion">Twice a month.</span>
              </h2>
            </div>
            <div className="md:col-span-5 md:pl-8 md:border-l md:border-paper/15 flex flex-col gap-3">
              <p className="text-paper/70 leading-relaxed">
                Field notes, market commentary, and architectural dossiers from RAZE directors and the architects we work with. Quietly serious, never promotional.
              </p>
              <Cta
                href="/journal"
                variant="outline"
                className="text-paper border-paper/40 hover:border-paper hover:bg-paper hover:text-ink mt-2 self-start"
              >
                Read all entries
              </Cta>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-5">
            {/* Featured large */}
            <Reveal className="md:col-span-7">
              <Link
                href={`/journal/${JOURNAL[0].slug}`}
                className="group block border border-paper/30 bg-paper text-ink overflow-hidden"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={JOURNAL[0].cover}
                    alt={JOURNAL[0].title}
                    fill
                    sizes="(min-width: 768px) 60vw, 100vw"
                    className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                  <div className="absolute top-3 left-3 md:top-4 md:left-4 font-mono text-[10px] uppercase tracking-[0.18em] bg-paper text-ink px-2 py-1 border border-ink">
                    {JOURNAL[0].category}
                  </div>
                </div>
                <div className="p-5 md:p-7">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone">
                    {fmtDate(JOURNAL[0].publishedISO)} · {JOURNAL[0].readingTime} min read · {JOURNAL[0].city}
                  </p>
                  <h3 className="display-lg text-[clamp(1.6rem,3.2vw,2.8rem)] tracking-[-0.035em] leading-[0.96] mt-3 group-hover:text-vermillion transition-colors duration-300">
                    {JOURNAL[0].title}
                  </h3>
                  <p className="mt-4 text-ink/75 leading-relaxed max-w-2xl">{JOURNAL[0].excerpt}</p>
                  <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/60">
                    By {JOURNAL[0].author} · {JOURNAL[0].authorRole}
                  </p>
                </div>
              </Link>
            </Reveal>

            {/* Stack of 3 */}
            <div className="md:col-span-5 flex flex-col gap-3 md:gap-5">
              {JOURNAL.slice(1, 4).map((post, i) => (
                <Reveal key={post.slug} delay={0.1 + i * 0.06}>
                  <Link
                    href={`/journal/${post.slug}`}
                    className="group flex gap-4 md:gap-5 border border-paper/30 bg-paper text-ink p-4 md:p-5 hover:bg-paper-dark transition-colors duration-300"
                  >
                    <div className="relative shrink-0 w-24 h-24 md:w-32 md:h-32 overflow-hidden border border-ink/20">
                      <Image
                        src={post.cover}
                        alt={post.title}
                        fill
                        sizes="128px"
                        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                      />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone">
                        {post.category} · {post.readingTime} min
                      </p>
                      <h3 className="text-base md:text-lg font-medium tracking-tight mt-1 leading-snug group-hover:text-vermillion transition-colors duration-300 line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-[12px] text-ink/65 leading-relaxed mt-2 line-clamp-2">
                        {post.excerpt}
                      </p>
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/50 mt-auto pt-3 border-t border-ink/15">
                        {fmtDate(post.publishedISO)}
                      </p>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT TEASER */}
      <section className="relative px-6 md:px-12 py-24 md:py-36">
        <div className="mx-auto max-w-[1480px] grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-end">
          <div className="md:col-span-8">
            <p className="num-marker text-stone mb-5">VII · By Appointment</p>
            <Reveal>
              <h2
                className="display-xl text-ink leading-[0.86] tracking-[-0.045em]"
                style={{ fontSize: "clamp(3rem, 9vw, 9rem)" }}
              >
                Visit a residence.
                <br />
                <span className="editorial italic text-vermillion" style={{ fontSize: "0.92em" }}>
                  Then we&apos;ll talk.
                </span>
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-4 md:pl-8 md:border-l md:border-ink/15 flex flex-col gap-5">
            <Reveal delay={0.1}>
              <p className="text-base text-ink/75 leading-relaxed">
                Every RAZE viewing is private. We meet you on site, with the studio drawings, the restoration record, and — usually — the architect&apos;s office on speaker.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <Cta href="/contact" size="lg">Request Private Viewing</Cta>
            </Reveal>
            <Reveal delay={0.3}>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone">
                Reply within 12 hours · 7 days a week · GMT
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

function PhilosophySection() {
  const principles = [
    {
      num: "01",
      title: "Architect-attributed only",
      body: "Every property is the documented work of an identified architecture practice — built, restored, or commissioned.",
    },
    {
      num: "02",
      title: "Private circulation",
      body: "Properties are circulated via a 14-director network across 38 cities. Never published. Never on a portal.",
    },
    {
      num: "03",
      title: "Single mandate",
      body: "One director per property. One director per buyer. The relationship survives the transaction.",
    },
    {
      num: "04",
      title: "Editorial standard",
      body: "Every dossier is produced to publishable standard — the same monograph quality the building's architect would expect.",
    },
  ];

  return (
    <section className="relative px-6 md:px-12 py-24 md:py-36 bg-ink text-paper">
      <div className="paper-grain opacity-[0.04]" aria-hidden="true" />
      <div className="mx-auto max-w-[1480px] relative">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          <div className="md:col-span-7">
            <p className="num-marker text-paper/55 mb-6">III · Philosophy</p>
            <Reveal>
              <h2
                className="display-xl text-paper leading-[0.88] tracking-[-0.045em]"
                style={{ fontSize: "clamp(2.6rem, 7.5vw, 7.5rem)" }}
              >
                We do not list
                <br />
                publicly.
                <br />
                <span
                  className="editorial italic text-vermillion"
                  style={{ fontSize: "0.96em" }}
                >
                  We circulate.
                </span>
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-10 text-base md:text-lg text-paper/80 leading-relaxed max-w-2xl">
                RAZE was founded in Amsterdam in 2009 on a single discipline: every property we represent must be, in some demonstrable way, the work of an identifiable architect. No portfolio, no flips, no anonymous resales.
              </p>
            </Reveal>
            <Reveal delay={0.25}>
              <p className="mt-5 text-base md:text-lg text-paper/80 leading-relaxed max-w-2xl">
                The mandate book is private. New properties enter via studio referral or principal request. They leave via a single transaction conducted by the regional director.
              </p>
            </Reveal>
            <Reveal delay={0.35}>
              <div className="mt-10">
                <Cta
                  href="/about"
                  variant="outline"
                  className="text-paper border-paper/40 hover:bg-paper hover:text-ink hover:border-paper"
                >
                  Read the full doctrine
                </Cta>
              </div>
            </Reveal>
          </div>

          <div className="md:col-span-4 md:col-start-9 flex flex-col gap-px">
            {principles.map((principle, i) => (
              <Reveal key={principle.num} delay={0.1 + i * 0.08}>
                <div className="bg-ink-soft py-5 px-5 group hover:bg-vermillion transition-colors duration-300 border-t border-paper/15 last:border-b">
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/60 group-hover:text-paper">
                      {principle.num}
                    </span>
                    <div>
                      <h3 className="text-lg md:text-xl tracking-tight font-medium text-paper">
                        {principle.title}
                      </h3>
                      <p className="text-sm text-paper/75 mt-2 leading-relaxed group-hover:text-paper/95">
                        {principle.body}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  service,
}: {
  service: { index: string; title: string; description: string; bullets: string[]; href: string };
}) {
  return (
    <Link
      href={service.href}
      className="group bg-paper-dark hover:bg-vermillion transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] p-8 md:p-12 flex flex-col min-h-[320px] md:min-h-[420px] relative"
    >
      <div className="flex items-start justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone group-hover:text-paper">
          Service / {service.index}
        </span>
        <span className="grid place-items-center w-9 h-9 rounded-full border border-ink group-hover:border-paper group-hover:bg-paper text-ink transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="1.4">
            <path d="M3.5 9.5L9.5 3.5" strokeLinecap="square" />
            <path d="M4.5 3.5H9.5V8.5" strokeLinecap="square" />
          </svg>
        </span>
      </div>

      <h3
        className="display-lg text-ink group-hover:text-paper transition-colors duration-500 mt-10 leading-[0.86]"
        style={{ fontSize: "clamp(3rem, 6vw, 5.4rem)" }}
      >
        {service.title}
      </h3>

      <p className="mt-6 text-ink/75 group-hover:text-paper/95 transition-colors duration-500 max-w-md text-[15px] leading-relaxed">
        {service.description}
      </p>

      <ul className="mt-auto pt-8 grid grid-cols-2 gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/70 group-hover:text-paper/85 transition-colors duration-500">
        {service.bullets.map((b) => (
          <li key={b} className="flex items-start gap-2">
            <span className="inline-block w-3 h-px bg-current mt-2.5 shrink-0" />
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </Link>
  );
}

function fmtDate(iso: string) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
