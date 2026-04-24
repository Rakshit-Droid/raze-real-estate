import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROPERTIES, getProperty, getAgent, similarProperties } from "@/lib/data";
import { PropertyGallery } from "@/components/properties/property-gallery";
import { PropertyCard } from "@/components/property-card";
import { Cta } from "@/components/cta-button";
import { Reveal } from "@/components/scroll-reveal";
import { formatPrice, formatPriceFull } from "@/lib/utils";

export async function generateStaticParams() {
  return PROPERTIES.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: PageProps<"/properties/[id]">) {
  const { id } = await params;
  const p = getProperty(id);
  if (!p) return { title: "Property — RAZE" };
  return {
    title: `${p.name} — ${p.city} — RAZE`,
    description: p.summary,
  };
}

export default async function PropertyDetailPage({ params }: PageProps<"/properties/[id]">) {
  const { id } = await params;
  const property = getProperty(id);
  if (!property) notFound();
  const agent = getAgent(property.agentSlug);
  const similars = similarProperties(property, 3);

  return (
    <article className="relative pt-28 md:pt-36 pb-24 md:pb-36">
      {/* Header */}
      <header className="px-6 md:px-12">
        <div className="mx-auto max-w-[1480px] grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-end">
          <div className="md:col-span-8">
            <Reveal>
              <div className="flex items-center gap-3 mb-5">
                <Link href="/properties" className="num-marker text-stone hover:text-ink transition-colors inline-flex items-center gap-2">
                  <svg width="11" height="11" viewBox="0 0 11 11" fill="none" stroke="currentColor" strokeWidth="1.4" className="rotate-180">
                    <path d="M2 5.5H9M6 2.5L9 5.5L6 8.5" strokeLinecap="square" />
                  </svg>
                  All properties
                </Link>
                <span className="text-stone">·</span>
                <span className="num-marker text-stone">{property.ref}</span>
                <span className="text-stone">·</span>
                <StatusBadge status={property.status} />
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <h1
                className="display-xl text-ink leading-[0.86] tracking-[-0.045em]"
                style={{ fontSize: "clamp(2.6rem, 8vw, 7.5rem)" }}
              >
                {property.name}
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="editorial italic text-vermillion mt-4 text-[clamp(1.4rem,2.6vw,2.4rem)] leading-tight max-w-3xl">
                {property.summary}
              </p>
            </Reveal>
          </div>

          <div className="md:col-span-4 md:pl-8 md:border-l md:border-ink/15 flex flex-col gap-3">
            <Reveal delay={0.1}>
              <div className="flex items-baseline justify-between">
                <span className="num-marker text-stone">Asking</span>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone">{property.currency}</span>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="display-lg text-ink leading-none" style={{ fontSize: "clamp(2rem, 3.6vw, 3.4rem)" }}>
                {formatPriceFull(property.price, property.currency)}
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone">
                ≈ {formatPrice(Math.round(property.price * (property.currency === "USD" ? 1 : property.currency === "EUR" ? 1.08 : property.currency === "GBP" ? 1.27 : property.currency === "AED" ? 0.27 : 0.0067)), "USD")} USD · price on application available
              </p>
            </Reveal>
            <Reveal delay={0.25}>
              <div className="mt-2 flex flex-col gap-2">
                <Cta href={`#book`} size="md">Request Private Viewing</Cta>
                <Cta href={`#agent`} size="md" variant="outline">Speak to Director</Cta>
              </div>
            </Reveal>
          </div>
        </div>
      </header>

      {/* Gallery */}
      <section className="mt-10 md:mt-14 px-6 md:px-12">
        <div className="mx-auto max-w-[1480px]">
          <Reveal>
            <PropertyGallery images={property.gallery} alt={`${property.name}, ${property.city}`} />
          </Reveal>
        </div>
      </section>

      {/* Specs strip */}
      <section className="mt-10 md:mt-14 px-6 md:px-12">
        <div className="mx-auto max-w-[1480px] grid grid-cols-2 md:grid-cols-6 gap-px bg-ink border border-ink">
          <Spec label="Type" value={property.kind} />
          <Spec label="Bedrooms" value={String(property.bedrooms)} />
          <Spec label="Bathrooms" value={String(property.bathrooms)} />
          <Spec label="Area" value={`${property.sqft.toLocaleString()} sqft`} />
          <Spec label="Year" value={String(property.year)} />
          <Spec label="Architect" value={property.architect} small />
        </div>
      </section>

      {/* Description + features */}
      <section className="mt-16 md:mt-24 px-6 md:px-12">
        <div className="mx-auto max-w-[1480px] grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          <div className="md:col-span-7">
            <Reveal>
              <p className="num-marker text-stone mb-5">The Dossier</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="display-lg text-[clamp(1.8rem,3.4vw,2.8rem)] tracking-[-0.035em] leading-[0.96] mb-8">
                A residence with documented authorship.
              </h2>
            </Reveal>
            <div className="space-y-5 text-[15px] md:text-base text-ink/80 leading-relaxed">
              {property.description.map((para, i) => (
                <Reveal key={i} delay={0.1 + i * 0.05}>
                  <p>{para}</p>
                </Reveal>
              ))}
            </div>
          </div>

          <aside className="md:col-span-5 md:pl-8 md:border-l md:border-ink/15">
            <Reveal>
              <p className="num-marker text-stone mb-5">Notable / Inclusions</p>
            </Reveal>
            <ul className="divide-y divide-ink/15 border-y border-ink/15">
              {property.features.map((feature, i) => (
                <Reveal key={feature} delay={0.05 + i * 0.04}>
                  <li className="flex items-start gap-4 py-3.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone shrink-0 w-6 mt-0.5">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[14px] md:text-[15px] text-ink/90">{feature}</span>
                  </li>
                </Reveal>
              ))}
            </ul>

            {/* Location card */}
            <Reveal delay={0.2}>
              <div className="mt-8 border border-ink overflow-hidden">
                <LocationMap lat={property.lat} lng={property.lng} city={property.city} country={property.country} />
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      {/* Agent card */}
      {agent && (
        <section id="agent" className="mt-20 md:mt-32 px-6 md:px-12">
          <div className="mx-auto max-w-[1480px]">
            <Reveal>
              <p className="num-marker text-stone mb-6">Represented by</p>
            </Reveal>
            <Reveal delay={0.05}>
              <Link
                href={`/agents/${agent.slug}`}
                className="group block border border-ink overflow-hidden hover:bg-paper-dark transition-colors duration-300"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
                  <div className="md:col-span-4 lg:col-span-3 relative aspect-[3/4] md:aspect-auto md:min-h-[360px] bg-bone">
                    <Image
                      src={agent.portrait}
                      alt={agent.name}
                      fill
                      sizes="(min-width: 1024px) 25vw, 100vw"
                      className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                    />
                  </div>
                  <div className="md:col-span-8 lg:col-span-9 p-8 md:p-10 lg:p-12 flex flex-col">
                    <div className="flex items-baseline justify-between gap-4 mb-2">
                      <p className="num-marker text-stone">Director · {agent.city}</p>
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone">Joined {agent.joinedYear}</span>
                    </div>
                    <h3 className="display-lg text-[clamp(1.8rem,3.4vw,3.2rem)] tracking-[-0.035em] leading-[0.96]">
                      {agent.name}
                    </h3>
                    <p className="text-base text-ink/75 mt-2">{agent.title}</p>
                    <p className="mt-5 text-[15px] text-ink/85 leading-relaxed max-w-2xl">{agent.bio[0]}</p>

                    <div className="mt-auto pt-6 grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/70 border-t border-ink/15">
                      <div>
                        <span className="block text-stone">Languages</span>
                        <span className="text-ink">{agent.languages.join(" · ")}</span>
                      </div>
                      <div>
                        <span className="block text-stone">Speciality</span>
                        <span className="text-ink">{agent.speciality}</span>
                      </div>
                      <div>
                        <span className="block text-stone">Direct</span>
                        <span className="text-ink lowercase tracking-tight">{agent.email}</span>
                      </div>
                      <div>
                        <span className="block text-stone">Telephone</span>
                        <span className="text-ink">{agent.phone}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </Reveal>
          </div>
        </section>
      )}

      {/* Booking CTA */}
      <section id="book" className="mt-20 md:mt-32 px-6 md:px-12">
        <div className="mx-auto max-w-[1480px] bg-ink text-paper p-8 md:p-16 lg:p-20 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 relative overflow-hidden">
          <div className="paper-grain opacity-[0.04]" aria-hidden="true" />
          <div className="md:col-span-7 relative">
            <p className="num-marker text-paper/55 mb-5">Private Viewing · By Appointment</p>
            <h2
              className="display-xl text-paper leading-[0.86] tracking-[-0.045em]"
              style={{ fontSize: "clamp(2.4rem, 6vw, 5.4rem)" }}
            >
              Visit {property.name}.
              <br />
              <span className="editorial italic text-vermillion">In {property.city}.</span>
            </h2>
            <p className="mt-6 text-paper/75 leading-relaxed max-w-xl">
              We meet you on site, with the studio drawings, the restoration record, and — usually — {agent?.name.split(" ")[0]} on speaker. Bring whoever needs to see it.
            </p>
          </div>
          <div className="md:col-span-5 relative flex flex-col gap-4">
            <Cta href={`/contact?property=${property.id}`} size="lg" className="bg-vermillion hover:bg-paper hover:text-ink text-paper">
              Request Private Viewing
            </Cta>
            <Cta href={`/contact?property=${property.id}&intent=dossier`} size="lg" variant="outline" className="border-paper/50 text-paper hover:bg-paper hover:text-ink">
              Request Full Dossier (PDF)
            </Cta>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper/55 mt-2">
              Reply within 12 hours · {agent?.phone} · {agent?.email}
            </p>
          </div>
        </div>
      </section>

      {/* Similar properties */}
      <section className="mt-20 md:mt-32 px-6 md:px-12">
        <div className="mx-auto max-w-[1480px]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-end mb-10 md:mb-12">
            <div className="md:col-span-7">
              <Reveal>
                <p className="num-marker text-stone mb-5">Adjacent Mandates</p>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="display-lg text-[clamp(2rem,4.5vw,3.6rem)] tracking-[-0.035em] leading-[0.96]">
                  Properties of related <span className="editorial italic text-vermillion">authorship.</span>
                </h2>
              </Reveal>
            </div>
            <div className="md:col-span-5 md:pl-8 md:border-l md:border-ink/15">
              <Reveal delay={0.1}>
                <p className="text-ink/70 leading-relaxed">
                  Three additional properties from the active book — selected for similarity in type, region, or architectural temperament.
                </p>
              </Reveal>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {similars.map((p, i) => (
              <PropertyCard key={p.id} property={p} index={i} />
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}

function Spec({ label, value, small }: { label: string; value: string; small?: boolean }) {
  return (
    <div className="bg-paper-dark p-4 md:p-6 flex flex-col gap-1">
      <span className="num-marker text-stone">{label}</span>
      <span className={`tracking-tight text-ink ${small ? "text-sm md:text-base font-medium" : "text-lg md:text-2xl font-medium"}`}>
        {value}
      </span>
    </div>
  );
}

function StatusBadge({ status }: { status: "available" | "in-negotiation" | "private" }) {
  const map = {
    available: { label: "Available", className: "bg-paper text-ink border-ink" },
    "in-negotiation": { label: "In Negotiation", className: "bg-vermillion text-paper border-vermillion" },
    private: { label: "Private Mandate", className: "bg-ink text-paper border-ink" },
  } as const;
  const { label, className } = map[status];
  return (
    <span className={`font-mono text-[10px] uppercase tracking-[0.18em] px-2 py-1 border ${className}`}>
      <span className="inline-block w-1 h-1 rounded-full bg-current mr-1.5 align-middle" />
      {label}
    </span>
  );
}

function LocationMap({ lat, lng, city, country }: { lat: number; lng: number; city: string; country: string }) {
  return (
    <div className="bg-paper-dark p-6 md:p-8 relative">
      <div className="absolute inset-0 opacity-30" aria-hidden="true">
        <svg width="100%" height="100%" viewBox="0 0 200 200" preserveAspectRatio="none">
          <defs>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.4" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" className="text-ink" />
        </svg>
      </div>
      <div className="relative">
        <p className="num-marker text-stone mb-2">Location</p>
        <p className="display-lg text-[clamp(1.4rem,2.4vw,2rem)] tracking-[-0.035em] leading-[0.96] text-ink">
          {city}<span className="text-vermillion">, </span>{country}
        </p>
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/70">
          {lat.toFixed(4)}° N · {Math.abs(lng).toFixed(4)}° {lng < 0 ? "W" : "E"}
        </p>
        <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-stone">
          Exact address disclosed on private appointment
        </p>
      </div>
    </div>
  );
}
