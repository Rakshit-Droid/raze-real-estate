import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JOURNAL, getJournal } from "@/lib/data";
import { Reveal } from "@/components/scroll-reveal";
import { Cta } from "@/components/cta-button";

export async function generateStaticParams() {
  return JOURNAL.map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({ params }: PageProps<"/journal/[slug]">) {
  const { slug } = await params;
  const post = getJournal(slug);
  if (!post) return { title: "Journal — RAZE" };
  return {
    title: `${post.title} — Journal — RAZE`,
    description: post.excerpt,
  };
}

function fmtDate(iso: string) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default async function JournalArticlePage({ params }: PageProps<"/journal/[slug]">) {
  const { slug } = await params;
  const post = getJournal(slug);
  if (!post) notFound();
  const others = JOURNAL.filter((j) => j.slug !== post.slug).slice(0, 3);

  return (
    <article className="relative pt-28 md:pt-36 pb-24 md:pb-36">
      {/* HEADER */}
      <header className="px-6 md:px-12">
        <div className="mx-auto max-w-[1480px]">
          <Reveal>
            <div className="flex items-center gap-3 mb-6">
              <Link
                href="/journal"
                className="num-marker text-stone hover:text-ink transition-colors inline-flex items-center gap-2"
              >
                <svg width="11" height="11" viewBox="0 0 11 11" fill="none" stroke="currentColor" strokeWidth="1.4" className="rotate-180">
                  <path d="M2 5.5H9M6 2.5L9 5.5L6 8.5" strokeLinecap="square" />
                </svg>
                Journal
              </Link>
              <span className="text-stone">·</span>
              <span className="num-marker text-vermillion">{post.category}</span>
              <span className="text-stone">·</span>
              <span className="num-marker text-stone">{post.city}</span>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
            <div className="md:col-span-9">
              <Reveal delay={0.05}>
                <h1
                  className="display-xl text-ink leading-[0.86] tracking-[-0.045em]"
                  style={{ fontSize: "clamp(2.4rem, 8vw, 8rem)" }}
                >
                  {post.title}
                </h1>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="editorial italic text-vermillion mt-6 text-[clamp(1.4rem,2.6vw,2.4rem)] leading-tight max-w-3xl">
                  {post.excerpt}
                </p>
              </Reveal>
            </div>
          </div>

          <Reveal delay={0.15}>
            <div className="mt-10 border-t border-ink pt-5 flex flex-wrap items-center gap-x-8 gap-y-2 font-mono text-[11px] uppercase tracking-[0.18em] text-stone">
              <span>By <span className="text-ink">{post.author}</span></span>
              <span>{post.authorRole}</span>
              <span>{fmtDate(post.publishedISO)}</span>
              <span>{post.readingTime} min read</span>
            </div>
          </Reveal>
        </div>
      </header>

      {/* COVER */}
      <section className="mt-12 md:mt-16 px-6 md:px-12">
        <div className="mx-auto max-w-[1480px] relative aspect-[16/9] border border-ink overflow-hidden bg-bone">
          <Image
            src={post.cover}
            alt={post.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* BODY — drop cap on first para */}
      <section className="mt-16 md:mt-24 px-6 md:px-12">
        <div className="mx-auto max-w-[1480px] grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          <aside className="md:col-span-2 md:col-start-1">
            <div className="md:sticky md:top-32 flex md:flex-col gap-3 md:gap-2">
              <p className="num-marker text-stone">Article / {String(JOURNAL.indexOf(post) + 1).padStart(2, "0")}</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/60 hidden md:block">
                {post.category}
                <br />
                {post.city}
                <br />
                {fmtDate(post.publishedISO)}
              </p>
            </div>
          </aside>
          <div className="md:col-span-8 md:col-start-3">
            {post.body.map((para, i) => (
              <Reveal key={i} delay={i * 0.04}>
                {i === 0 ? (
                  <p className="text-[18px] md:text-[20px] leading-relaxed text-ink/90 mb-6 first-letter:editorial first-letter:text-vermillion first-letter:text-[5em] first-letter:float-left first-letter:leading-[0.85] first-letter:mr-3 first-letter:mt-1">
                    {para}
                  </p>
                ) : (
                  <p className="text-[16px] md:text-[18px] leading-relaxed text-ink/85 mb-5">{para}</p>
                )}
              </Reveal>
            ))}

            {/* Pull quote */}
            <Reveal delay={0.2}>
              <blockquote className="my-12 md:my-16 border-y border-ink py-8 md:py-10 text-center">
                <p className="editorial italic text-vermillion text-[clamp(1.6rem,3.5vw,2.6rem)] leading-tight max-w-3xl mx-auto">
                  &ldquo;The dossier is the deliverable. The closing follows from it.&rdquo;
                </p>
                <footer className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-stone">
                  — RAZE doctrine, principle IV
                </footer>
              </blockquote>
            </Reveal>

            <Reveal delay={0.25}>
              <p className="text-[16px] md:text-[18px] leading-relaxed text-ink/85 mb-5">
                Continued circulation occurs through the regional director network. Principal interest is logged, qualified, and either matched to existing or upcoming inventory, or — where appropriate — escalated for early access to forthcoming mandates.
              </p>
            </Reveal>

            {/* Author card */}
            <Reveal delay={0.3}>
              <div className="mt-12 md:mt-16 border border-ink p-6 md:p-8 bg-paper-dark flex flex-col md:flex-row md:items-center gap-6">
                <div className="md:flex-1">
                  <p className="num-marker text-stone mb-2">Written by</p>
                  <h3 className="text-xl md:text-2xl tracking-tight font-medium">{post.author}</h3>
                  <p className="text-sm text-ink/70 mt-1">{post.authorRole}</p>
                </div>
                <Cta href={`/agents`} variant="outline">View director profile</Cta>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* OTHER ARTICLES */}
      <section className="mt-24 md:mt-36 px-6 md:px-12">
        <div className="mx-auto max-w-[1480px]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-end mb-10 md:mb-12">
            <div className="md:col-span-7">
              <Reveal>
                <p className="num-marker text-stone mb-5">Read next</p>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="display-lg text-[clamp(2rem,4vw,3.4rem)] tracking-[-0.038em] leading-[0.94]">
                  More from <span className="editorial italic text-vermillion">the dispatch.</span>
                </h2>
              </Reveal>
            </div>
            <div className="md:col-span-5 md:pl-8 md:border-l md:border-ink/15 flex justify-end">
              <Cta href="/journal" variant="outline">All entries</Cta>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {others.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.05}>
                <Link href={`/journal/${p.slug}`} className="group block">
                  <div className="relative aspect-[5/4] overflow-hidden border border-ink bg-bone">
                    <Image
                      src={p.cover}
                      alt={p.title}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-[1400ms] ease-rubber group-hover:scale-[1.04]"
                    />
                    <div className="absolute top-3 left-3 md:top-4 md:left-4 font-mono text-[10px] uppercase tracking-[0.18em] bg-paper text-ink px-2 py-1 border border-ink">
                      {p.category}
                    </div>
                  </div>
                  <div className="pt-4">
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone">
                      {fmtDate(p.publishedISO)} · {p.readingTime} min
                    </p>
                    <h3 className="text-lg md:text-xl tracking-tight font-medium mt-2 group-hover:text-vermillion transition-colors">
                      {p.title}
                    </h3>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
