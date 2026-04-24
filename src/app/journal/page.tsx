import Image from "next/image";
import Link from "next/link";
import { JOURNAL } from "@/lib/data";
import { Reveal } from "@/components/scroll-reveal";

export const metadata = {
  title: "Journal — RAZE",
  description:
    "Field notes, market commentary, and architectural dossiers from RAZE directors. Twice a month. Quietly serious, never promotional.",
};

const CATEGORIES = ["All", "Architecture", "Market", "Interior", "Field Notes", "Dossier"] as const;

function fmtDate(iso: string) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function JournalPage() {
  const featured = JOURNAL[0];
  const rest = JOURNAL.slice(1);

  return (
    <article className="relative pt-28 md:pt-36 pb-24 md:pb-36">
      {/* HEADER */}
      <header className="px-6 md:px-12">
        <div className="mx-auto max-w-[1480px] grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-end">
          <div className="md:col-span-9">
            <Reveal>
              <p className="num-marker text-stone mb-5">Journal · The Dispatch</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h1
                className="display-xl text-ink leading-[0.86] tracking-[-0.045em]"
                style={{ fontSize: "clamp(2.8rem, 11vw, 12rem)" }}
              >
                Notes from the office.
                <br />
                <span className="editorial italic text-vermillion">Twice a month.</span>
              </h1>
            </Reveal>
          </div>
          <div className="md:col-span-3 md:pl-8 md:border-l md:border-ink/15">
            <Reveal delay={0.1}>
              <p className="text-ink/75 leading-relaxed">
                Field notes, market commentary, and architectural dossiers — written by RAZE directors and the architects we work with.
              </p>
            </Reveal>
          </div>
        </div>
      </header>

      {/* CATEGORY BAR */}
      <nav className="mt-10 md:mt-14 px-6 md:px-12">
        <div className="mx-auto max-w-[1480px] border-y border-ink py-4 flex flex-wrap items-center gap-2">
          <span className="num-marker text-stone mr-2">Categories</span>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              className="raze-btn group inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] tracking-tight border border-ink hover:bg-ink hover:text-paper transition-colors duration-300"
            >
              {c}
              <span className="font-mono text-[10px] tracking-tight text-stone group-hover:text-paper/70">
                {c === "All" ? JOURNAL.length : JOURNAL.filter((j) => j.category === c).length}
              </span>
            </button>
          ))}
        </div>
      </nav>

      {/* FEATURED */}
      <section className="mt-12 md:mt-16 px-6 md:px-12">
        <div className="mx-auto max-w-[1480px]">
          <Reveal>
            <Link
              href={`/journal/${featured.slug}`}
              className="group block border border-ink overflow-hidden hover:bg-paper-dark transition-colors duration-300"
            >
              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-7 relative aspect-[16/10] md:aspect-auto md:min-h-[460px] overflow-hidden">
                  <Image
                    src={featured.cover}
                    alt={featured.title}
                    fill
                    sizes="(min-width: 768px) 60vw, 100vw"
                    className="object-cover transition-transform duration-[1400ms] ease-rubber group-hover:scale-[1.04]"
                  />
                  <div className="absolute top-3 left-3 md:top-4 md:left-4 font-mono text-[10px] uppercase tracking-[0.18em] bg-paper text-ink px-2 py-1 border border-ink">
                    Latest · {featured.category}
                  </div>
                </div>
                <div className="md:col-span-5 p-8 md:p-10 lg:p-12 flex flex-col">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone">
                    {fmtDate(featured.publishedISO)} · {featured.readingTime} min · {featured.city}
                  </p>
                  <h2 className="display-lg text-[clamp(1.8rem,3.6vw,3.4rem)] tracking-[-0.035em] leading-[0.96] mt-4 group-hover:text-vermillion transition-colors duration-300">
                    {featured.title}
                  </h2>
                  <p className="mt-5 text-ink/80 leading-relaxed">{featured.excerpt}</p>
                  <p className="mt-auto pt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/65 border-t border-ink/15">
                    By {featured.author} · {featured.authorRole}
                  </p>
                </div>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* GRID */}
      <section className="mt-12 md:mt-16 px-6 md:px-12">
        <div className="mx-auto max-w-[1480px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12 md:gap-y-16">
          {rest.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.06}>
              <Link href={`/journal/${post.slug}`} className="group block">
                <div className="relative aspect-[5/4] overflow-hidden border border-ink bg-bone">
                  <Image
                    src={post.cover}
                    alt={post.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[1400ms] ease-rubber group-hover:scale-[1.04]"
                  />
                  <div className="absolute top-3 left-3 md:top-4 md:left-4 font-mono text-[10px] uppercase tracking-[0.18em] bg-paper text-ink px-2 py-1 border border-ink">
                    {post.category}
                  </div>
                </div>
                <div className="pt-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone">
                    {fmtDate(post.publishedISO)} · {post.readingTime} min · {post.city}
                  </p>
                  <h3 className="text-xl md:text-2xl tracking-tight font-medium leading-tight mt-2 group-hover:text-vermillion transition-colors duration-300">
                    {post.title}
                  </h3>
                  <p className="text-[14px] text-ink/70 leading-relaxed mt-2 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone mt-3 border-t border-ink/15 pt-3">
                    By {post.author}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </article>
  );
}
