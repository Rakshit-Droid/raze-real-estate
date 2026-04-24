import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/scroll-reveal";
import { Cta } from "@/components/cta-button";

export const metadata = {
  title: "Services — RAZE",
  description:
    "Four disciplines under one editorial standard: Buy, Sell, Rent, Manage. Plus architectural sourcing for principals commissioning new work.",
};

const SERVICES = [
  {
    id: "buy",
    num: "01",
    title: "Buy",
    tagline: "Single-mandate representation",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85",
    body: [
      "Every buy-side mandate at RAZE is single. One director knows you, your portfolio, and the residence you are pursuing. They have toured it, met its architect's office, read the structural review, and reviewed the title chain themselves.",
      "Properties are presented as a fully-produced editorial dossier — typically 36 to 80 pages, including original studio drawings, photography commissioned for the dossier, the building's authorship genealogy, and a closed-record inventory.",
      "The bid strategy is constructed with you over a single meeting. The closing is supervised by the same director from start to finish.",
    ],
    workflow: [
      { num: "01", title: "Brief", body: "Two-hour conversation, in person or by call. We map your existing residences, future ones, and the criteria for the next." },
      { num: "02", title: "Circulation", body: "Your director circulates appropriate properties privately. Typically 3-7 per quarter for an active brief." },
      { num: "03", title: "Dossier", body: "For each shortlisted property, we produce a full editorial dossier with diligence complete." },
      { num: "04", title: "Viewing", body: "On site, with the architect's office, the structural reviewer, and your director." },
      { num: "05", title: "Bid", body: "Single-mandate negotiation. We do not represent any other buyer for the same property." },
      { num: "06", title: "Closing", body: "Supervised end-to-end. The relationship continues into key handover and beyond." },
    ],
    fee: "1.0%–2.5% of transaction value, payable on close. Capped at €750,000 above €30M.",
  },
  {
    id: "sell",
    num: "02",
    title: "Sell",
    tagline: "Private circulation, never public",
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=2000&q=85",
    body: [
      "We do not list publicly. RAZE has not paid for an advertisement, MLS placement, or portal listing since the founding of the office in 2009. Every property we represent is circulated privately, via the 14-director regional network, to qualified principals across 38 cities.",
      "We accept a single seller mandate per property and do not split commissions with outside agents. Where a buy-side broker is involved, their fee is structured separately by the buyer.",
      "Each sell-side mandate begins with the production of an editorial dossier — typically 36 to 80 pages, often supervised by the building's architect and produced with original photography commissioned for the dossier.",
    ],
    workflow: [
      { num: "01", title: "Mandate brief", body: "Two-meeting intake: principal interview, then on-site walk with the architect (where applicable)." },
      { num: "02", title: "Diligence", body: "Structural review, restoration record, title chain, and authorship genealogy compiled before circulation." },
      { num: "03", title: "Dossier production", body: "Editorial dossier with original photography, drawings, and supervising architect text where commissioned." },
      { num: "04", title: "Circulation", body: "Private placement via the 14-director regional network. Typically 35–80 qualified principals per dossier." },
      { num: "05", title: "Negotiation", body: "Single-mandate; we do not split commissions or place via outside brokers." },
      { num: "06", title: "Closing & afterward", body: "Closing supervised end-to-end. Many properties remain under our management post-sale." },
    ],
    fee: "2.5%–4.0% of transaction value. Editorial dossier production billed at cost (€18,000–€42,000) regardless of outcome.",
  },
  {
    id: "rent",
    num: "03",
    title: "Rent",
    tagline: "Long-stay residential, furnished",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=85",
    body: [
      "RAZE rents architect-attributed residences on long-stay residential leases. Three months minimum, twenty-four months maximum. Furnished only. Concierge service is included for every rental tenure.",
      "Where a property's owner has consented, we provide guests with the original studio drawings, the restoration record, and the authorship genealogy on arrival. The architect's monograph (where one exists) is left in the residence.",
      "Most rental tenures result in subsequent buy-side conversations. We do not solicit them.",
    ],
    workflow: [
      { num: "01", title: "Tenure brief", body: "Length, region, party, and any specific architectural temperament you wish to live with." },
      { num: "02", title: "Selection", body: "Typically 3-6 properties presented privately, with full architectural context." },
      { num: "03", title: "Viewing", body: "On site or virtually, depending on geography and schedule." },
      { num: "04", title: "Lease", body: "Standard residential lease, three to twenty-four months. No short-stay or vacation rental structures." },
      { num: "05", title: "Concierge", body: "On-arrival walk-through, full residence orientation, ongoing concierge for the tenure." },
    ],
    fee: "One month's rent, payable by the tenant. Owner side: 8% of gross rent collected.",
  },
  {
    id: "manage",
    num: "04",
    title: "Manage",
    tagline: "Multi-residence estate management",
    image:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=2000&q=85",
    body: [
      "For principals holding multiple architectural residences across regions, RAZE provides full estate management. Staff (where required), maintenance schedule, security supervision, vendor coordination, and a single quarterly report covering every property in the portfolio.",
      "We currently manage 41 residences on behalf of 12 principal families across 17 cities. The smallest portfolio under management is two residences; the largest is eleven.",
      "Estate management is conducted by a dedicated portfolio director who reports directly to your principal director.",
    ],
    workflow: [
      { num: "01", title: "Portfolio audit", body: "Full inspection of every residence in the portfolio. Maintenance schedule constructed." },
      { num: "02", title: "Standards alignment", body: "Maintenance, security, and operational standards aligned across all residences." },
      { num: "03", title: "Quarterly report", body: "Single bound report, every quarter, every residence. Currently averaging 96 pages." },
      { num: "04", title: "Single principal call", body: "One scheduled call per quarter with your portfolio director. Additional contact on request." },
    ],
    fee: "0.4%–0.8% of portfolio value annually, depending on residence count and complexity. Two-residence minimum.",
  },
];

export default function ServicesPage() {
  return (
    <article className="relative pt-28 md:pt-36 pb-24 md:pb-36">
      {/* HEADER */}
      <header className="px-6 md:px-12">
        <div className="mx-auto max-w-[1480px] grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
          <div className="md:col-span-9">
            <Reveal>
              <p className="num-marker text-stone mb-5">Practice / Four Disciplines</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h1
                className="display-xl text-ink leading-[0.86] tracking-[-0.045em]"
                style={{ fontSize: "clamp(2.8rem, 11vw, 12rem)" }}
              >
                Four practices.
                <br />
                <span className="editorial italic text-vermillion">One standard.</span>
              </h1>
            </Reveal>
          </div>
          <div className="md:col-span-3 md:pl-8 md:border-l md:border-ink/15 flex items-end">
            <Reveal delay={0.1}>
              <p className="text-ink/75 leading-relaxed">
                Buy, sell, rent, manage. Each discipline operates under a single editorial standard. Each is delivered by a director who has done the same kind of work themselves.
              </p>
            </Reveal>
          </div>
        </div>
      </header>

      {/* JUMP NAV */}
      <nav aria-label="Section index" className="mt-16 md:mt-24 px-6 md:px-12">
        <div className="mx-auto max-w-[1480px] flex flex-wrap gap-2 border-y border-ink py-4">
          {SERVICES.map((s) => (
            <Link
              key={s.id}
              href={`#${s.id}`}
              className="raze-btn group inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] tracking-tight border border-ink hover:bg-ink hover:text-paper transition-colors duration-300"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] opacity-60">{s.num}</span>
              {s.title}
            </Link>
          ))}
          <Link
            href="/contact"
            className="raze-btn group ml-auto inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] tracking-tight bg-ink text-paper hover:bg-vermillion transition-colors duration-300"
          >
            Speak to a director
            <svg width="11" height="11" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="1.4" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <path d="M3.5 9.5L9.5 3.5" strokeLinecap="square" />
              <path d="M4.5 3.5H9.5V8.5" strokeLinecap="square" />
            </svg>
          </Link>
        </div>
      </nav>

      {/* SERVICE BLOCKS */}
      {SERVICES.map((service, i) => (
        <ServiceBlock key={service.id} service={service} flipped={i % 2 === 1} />
      ))}

      {/* SOURCING TEASER */}
      <section className="mt-24 md:mt-36 px-6 md:px-12">
        <div className="mx-auto max-w-[1480px] bg-ink text-paper p-10 md:p-16 lg:p-20 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 relative overflow-hidden">
          <div className="paper-grain opacity-[0.04]" aria-hidden="true" />
          <div className="md:col-span-7 relative">
            <p className="num-marker text-paper/55 mb-5">Beyond the Four · Architectural Sourcing</p>
            <h2
              className="display-xl text-paper leading-[0.86] tracking-[-0.045em]"
              style={{ fontSize: "clamp(2.4rem, 6vw, 5.4rem)" }}
            >
              For principals commissioning new work,
              <br />
              <span className="editorial italic text-vermillion">we source the architect.</span>
            </h2>
            <p className="mt-6 text-paper/80 leading-relaxed max-w-2xl">
              When a principal wishes to commission a new residence — restoration of a historic property, ground-up architectural commission, or repositioning of an existing portfolio asset — RAZE provides the architectural sourcing. We curate the shortlist of practices, manage the brief, and supervise the appointment. We do not bill for the construction.
            </p>
          </div>
          <div className="md:col-span-5 relative flex flex-col gap-4 justify-end">
            <Cta href="/contact?service=sourcing" size="lg" className="bg-vermillion hover:bg-paper hover:text-ink text-paper">
              Begin a sourcing brief
            </Cta>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper/55">
              By referral only · 4 active sourcing engagements as of Q2 2026
            </p>
          </div>
        </div>
      </section>
    </article>
  );
}

function ServiceBlock({
  service,
  flipped,
}: {
  service: typeof SERVICES[number];
  flipped: boolean;
}) {
  return (
    <section id={service.id} className="mt-24 md:mt-36 px-6 md:px-12 scroll-mt-24">
      <div className="mx-auto max-w-[1480px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-start">
          {/* Title side */}
          <div className={`md:col-span-7 ${flipped ? "md:col-start-6" : ""}`}>
            <Reveal>
              <p className="num-marker text-stone mb-5">{service.num} · {service.tagline}</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2
                className="display-xl text-ink leading-[0.86] tracking-[-0.045em]"
                style={{ fontSize: "clamp(3rem, 11vw, 11rem)" }}
              >
                {service.title}
              </h2>
            </Reveal>
            <div className="mt-8 space-y-4 text-[15px] md:text-base text-ink/80 leading-relaxed max-w-2xl">
              {service.body.map((p, i) => (
                <Reveal key={i} delay={0.1 + i * 0.04}>
                  <p>{p}</p>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Image side */}
          <div className={`md:col-span-5 ${flipped ? "md:col-start-1 md:row-start-1" : ""}`}>
            <Reveal delay={0.1}>
              <div className="relative aspect-[4/5] border border-ink overflow-hidden bg-bone">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute top-3 left-3 md:top-4 md:left-4 font-mono text-[10px] uppercase tracking-[0.18em] bg-paper text-ink px-2 py-1 border border-ink">
                  Service / {service.num}
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Workflow */}
        <div className="mt-12 md:mt-16">
          <Reveal>
            <p className="num-marker text-stone mb-6">Workflow / {service.workflow.length} stages</p>
          </Reveal>
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-ink border border-ink">
            {service.workflow.map((step, i) => (
              <Reveal key={step.num} delay={i * 0.04}>
                <li className="bg-paper p-6 md:p-8 hover:bg-paper-dark transition-colors duration-300 min-h-[180px] flex flex-col">
                  <div className="flex items-baseline justify-between mb-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone">Stage / {step.num}</span>
                  </div>
                  <h3 className="text-lg md:text-xl tracking-tight font-medium mb-3">{step.title}</h3>
                  <p className="text-[14px] text-ink/75 leading-relaxed mt-auto">{step.body}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* Fee */}
        <Reveal delay={0.1}>
          <div className="mt-8 border-t border-ink pt-5 flex flex-col md:flex-row md:items-baseline md:justify-between gap-3">
            <div className="flex items-baseline gap-3">
              <span className="num-marker text-stone">Fee structure</span>
              <span className="text-[14px] md:text-[15px] text-ink/85">{service.fee}</span>
            </div>
            <Cta href={`/contact?service=${service.id}`} variant="outline">
              Engage {service.title.toLowerCase()} side
            </Cta>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
