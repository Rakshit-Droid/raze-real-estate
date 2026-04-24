import Image from "next/image";
import Link from "next/link";
import { AGENTS } from "@/lib/data";
import { Reveal } from "@/components/scroll-reveal";

export const metadata = {
  title: "Directors — RAZE",
  description:
    "Twenty-six directors across fourteen offices. Each region has a single named director who lives in the city they represent.",
};

export default function AgentsPage() {
  return (
    <article className="relative pt-28 md:pt-36 pb-24 md:pb-36">
      {/* HEADER */}
      <header className="px-6 md:px-12">
        <div className="mx-auto max-w-[1480px] grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-end">
          <div className="md:col-span-9">
            <Reveal>
              <p className="num-marker text-stone mb-5">Directors / {AGENTS.length} of 26 listed</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h1
                className="display-xl text-ink leading-[0.86] tracking-[-0.045em]"
                style={{ fontSize: "clamp(2.8rem, 11vw, 12rem)" }}
              >
                People we have asked
                <br />
                <span className="editorial italic text-vermillion">to do this work.</span>
              </h1>
            </Reveal>
          </div>
          <div className="md:col-span-3 md:pl-8 md:border-l md:border-ink/15">
            <Reveal delay={0.1}>
              <p className="text-ink/75 leading-relaxed">
                Each region has a single named director. They live in the city they represent — or in one near it. They speak the languages buyers ask about. They have toured the property.
              </p>
            </Reveal>
          </div>
        </div>
      </header>

      {/* GRID */}
      <section className="mt-16 md:mt-24 px-6 md:px-12">
        <div className="mx-auto max-w-[1480px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12 md:gap-y-16">
          {AGENTS.map((agent, i) => (
            <Reveal key={agent.slug} delay={i * 0.05}>
              <Link
                href={`/agents/${agent.slug}`}
                className="group block"
              >
                <div className="relative aspect-[3/4] overflow-hidden border border-ink bg-bone">
                  <Image
                    src={agent.portrait}
                    alt={agent.name}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-rubber group-hover:scale-[1.04]"
                  />
                  <div className="absolute top-3 left-3 md:top-4 md:left-4 font-mono text-[10px] uppercase tracking-[0.18em] bg-paper text-ink px-2 py-1 border border-ink">
                    Director / {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 md:bottom-4 md:left-4 md:right-4 flex items-end justify-between gap-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] bg-ink/65 backdrop-blur-md text-paper px-2 py-1">
                      {agent.region}
                    </span>
                    <span className="grid place-items-center w-9 h-9 rounded-full bg-paper text-ink translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-rubber">
                      <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="1.4">
                        <path d="M3.5 9.5L9.5 3.5" strokeLinecap="square" />
                        <path d="M4.5 3.5H9.5V8.5" strokeLinecap="square" />
                      </svg>
                    </span>
                  </div>
                </div>

                <div className="pt-4 grid grid-cols-12 gap-3">
                  <div className="col-span-9">
                    <h3 className="text-lg md:text-xl tracking-tight font-medium leading-tight">{agent.name}</h3>
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone mt-1">
                      {agent.title}
                    </p>
                  </div>
                  <div className="col-span-3 text-right font-mono text-[10px] uppercase tracking-[0.18em] text-stone">
                    {agent.languages.length} langs
                    <br />
                    <span className="text-ink/70">since {agent.joinedYear}</span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </article>
  );
}
