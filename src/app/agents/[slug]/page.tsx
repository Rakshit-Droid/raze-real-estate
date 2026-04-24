import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AGENTS, getAgent, propertiesByAgent } from "@/lib/data";
import { PropertyCard } from "@/components/property-card";
import { Cta } from "@/components/cta-button";
import { Reveal } from "@/components/scroll-reveal";

export async function generateStaticParams() {
  return AGENTS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/agents/[slug]">) {
  const { slug } = await params;
  const agent = getAgent(slug);
  if (!agent) return { title: "Director — RAZE" };
  return {
    title: `${agent.name} — Director — RAZE`,
    description: agent.bio[0],
  };
}

export default async function AgentPage({ params }: PageProps<"/agents/[slug]">) {
  const { slug } = await params;
  const agent = getAgent(slug);
  if (!agent) notFound();
  const properties = propertiesByAgent(agent.slug);

  return (
    <article className="relative pt-28 md:pt-36 pb-24 md:pb-36">
      {/* HEADER */}
      <header className="px-6 md:px-12">
        <div className="mx-auto max-w-[1480px]">
          <Reveal>
            <div className="flex items-center gap-3 mb-5">
              <Link href="/agents" className="num-marker text-stone hover:text-ink transition-colors inline-flex items-center gap-2">
                <svg width="11" height="11" viewBox="0 0 11 11" fill="none" stroke="currentColor" strokeWidth="1.4" className="rotate-180">
                  <path d="M2 5.5H9M6 2.5L9 5.5L6 8.5" strokeLinecap="square" />
                </svg>
                All directors
              </Link>
              <span className="text-stone">·</span>
              <span className="num-marker text-stone">{agent.region}</span>
              <span className="text-stone">·</span>
              <span className="num-marker text-vermillion">Joined {agent.joinedYear}</span>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-end">
            <div className="md:col-span-8">
              <Reveal delay={0.05}>
                <h1
                  className="display-xl text-ink leading-[0.86] tracking-[-0.045em]"
                  style={{ fontSize: "clamp(2.6rem, 9vw, 9rem)" }}
                >
                  {agent.name}
                </h1>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="editorial italic text-vermillion mt-4 text-[clamp(1.4rem,2.6vw,2.4rem)] leading-tight max-w-3xl">
                  {agent.title}
                </p>
              </Reveal>
            </div>
            <div className="md:col-span-4 md:pl-8 md:border-l md:border-ink/15 grid grid-cols-2 gap-4 font-mono text-[11px] uppercase tracking-[0.18em]">
              <Reveal delay={0.15}>
                <div>
                  <span className="block text-stone">Closed Volume</span>
                  <span className="text-ink text-[15px] font-sans tracking-tight">{agent.closedVolume}</span>
                </div>
              </Reveal>
              <Reveal delay={0.18}>
                <div>
                  <span className="block text-stone">Speciality</span>
                  <span className="text-ink text-[15px] font-sans tracking-tight">{agent.speciality}</span>
                </div>
              </Reveal>
              <Reveal delay={0.21}>
                <div>
                  <span className="block text-stone">Languages</span>
                  <span className="text-ink text-[15px] font-sans tracking-tight">{agent.languages.join(" · ")}</span>
                </div>
              </Reveal>
              <Reveal delay={0.24}>
                <div>
                  <span className="block text-stone">Lives in</span>
                  <span className="text-ink text-[15px] font-sans tracking-tight">{agent.city}</span>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </header>

      {/* PORTRAIT + BIO */}
      <section className="mt-16 md:mt-24 px-6 md:px-12">
        <div className="mx-auto max-w-[1480px] grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          <div className="md:col-span-5 lg:col-span-4">
            <Reveal>
              <div className="relative aspect-[3/4] border border-ink overflow-hidden bg-bone">
                <Image
                  src={agent.portrait}
                  alt={agent.name}
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="object-cover grayscale"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-6 border border-ink p-5 md:p-6 bg-paper-dark">
                <p className="num-marker text-stone mb-3">Direct contact</p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center justify-between border-b border-ink/15 py-1.5">
                    <span className="text-stone font-mono text-[10px] uppercase tracking-[0.18em]">Email</span>
                    <a href={`mailto:${agent.email}`} className="text-ink hover:text-vermillion transition-colors lowercase tracking-tight">
                      {agent.email}
                    </a>
                  </li>
                  <li className="flex items-center justify-between border-b border-ink/15 py-1.5">
                    <span className="text-stone font-mono text-[10px] uppercase tracking-[0.18em]">Telephone</span>
                    <a href={`tel:${agent.phone.replace(/\s/g, "")}`} className="text-ink hover:text-vermillion transition-colors font-mono">
                      {agent.phone}
                    </a>
                  </li>
                  <li className="flex items-center justify-between py-1.5">
                    <span className="text-stone font-mono text-[10px] uppercase tracking-[0.18em]">Reply</span>
                    <span className="text-ink">within 12 hours · GMT</span>
                  </li>
                </ul>
                <div className="mt-5">
                  <Cta href={`/contact?agent=${agent.slug}`} size="md">Begin a conversation</Cta>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="md:col-span-7 lg:col-span-8">
            <Reveal>
              <p className="num-marker text-stone mb-5">Biography / In their own words</p>
            </Reveal>
            <div className="space-y-5 text-[15px] md:text-[17px] text-ink/85 leading-relaxed max-w-2xl">
              {agent.bio.map((para, i) => (
                <Reveal key={i} delay={0.05 + i * 0.06}>
                  <p>{para}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2}>
              <blockquote className="mt-10 pl-6 border-l-2 border-vermillion">
                <p className="editorial italic text-[clamp(1.4rem,2.4vw,2rem)] leading-tight text-ink/90">
                  &ldquo;{agent.livesIn}&rdquo;
                </p>
                <footer className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-stone">
                  — On where they live
                </footer>
              </blockquote>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PROPERTIES */}
      {properties.length > 0 && (
        <section className="mt-24 md:mt-36 px-6 md:px-12">
          <div className="mx-auto max-w-[1480px]">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-end mb-10 md:mb-12">
              <div className="md:col-span-7">
                <Reveal>
                  <p className="num-marker text-stone mb-5">Currently Mandated</p>
                </Reveal>
                <Reveal delay={0.05}>
                  <h2 className="display-lg text-[clamp(2rem,4.5vw,3.6rem)] tracking-[-0.038em] leading-[0.94]">
                    {properties.length === 1 ? "One property" : `${properties.length} properties`} actively
                    <br />
                    represented by <span className="editorial italic text-vermillion">{agent.name.split(" ")[0]}</span>.
                  </h2>
                </Reveal>
              </div>
              <div className="md:col-span-5 md:pl-8 md:border-l md:border-ink/15">
                <Reveal delay={0.1}>
                  <p className="text-ink/70 leading-relaxed">
                    Properties listed below are the publicly disclosable selection from this director&apos;s active book. The remainder are circulated privately to qualified principals on request.
                  </p>
                </Reveal>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
              {properties.map((p, i) => (
                <PropertyCard key={p.id} property={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
