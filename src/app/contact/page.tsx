import { ContactForm } from "@/components/contact/contact-form";
import { Reveal } from "@/components/scroll-reveal";

export const metadata = {
  title: "Contact — RAZE",
  description:
    "Begin a conversation. Reply within 12 hours, 7 days a week, GMT.",
};

const OFFICES = [
  { city: "Amsterdam", line1: "Keizersgracht 240", line2: "1016 EN", country: "Netherlands", phone: "+31 20 308 4720", since: 2009 },
  { city: "New York", line1: "12 Bond Street, 5F", line2: "NY 10012", country: "United States", phone: "+1 212 419 0091", since: 2011 },
  { city: "London", line1: "47 Marylebone Lane", line2: "W1U 2NT", country: "United Kingdom", phone: "+44 20 7458 1100", since: 2014 },
  { city: "Tokyo", line1: "Aoyama 3-12-7", line2: "Minato-ku 107-0061", country: "Japan", phone: "+81 3 6427 9018", since: 2014 },
  { city: "Milan", line1: "Via Solferino 14", line2: "20121 MI", country: "Italy", phone: "+39 02 8631 7400", since: 2015 },
  { city: "Berlin", line1: "Rosenthaler Str. 51", line2: "10178", country: "Germany", phone: "+49 30 408 17320", since: 2017 },
  { city: "Dubai", line1: "DIFC Gate Building 9", line2: "Lvl 4", country: "U.A.E.", phone: "+971 4 568 9012", since: 2016 },
  { city: "Lisbon", line1: "Rua do Século 109", line2: "1200-432", country: "Portugal", phone: "+351 21 380 4429", since: 2018 },
];

export default function ContactPage() {
  return (
    <article className="relative pt-28 md:pt-36 pb-24 md:pb-36">
      {/* HEADER */}
      <header className="px-6 md:px-12">
        <div className="mx-auto max-w-[1480px] grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-end">
          <div className="md:col-span-9">
            <Reveal>
              <p className="num-marker text-stone mb-5">Contact / By Appointment</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h1
                className="display-xl text-ink leading-[0.86] tracking-[-0.045em]"
                style={{ fontSize: "clamp(2.8rem, 11vw, 12rem)" }}
              >
                Begin a
                <br />
                <span className="editorial italic text-vermillion">conversation.</span>
              </h1>
            </Reveal>
          </div>
          <div className="md:col-span-3 md:pl-8 md:border-l md:border-ink/15">
            <Reveal delay={0.1}>
              <p className="text-ink/75 leading-relaxed">
                Every enquiry is read by a director. Reply within twelve hours, seven days a week, GMT. The first conversation is unhurried and entirely without obligation.
              </p>
            </Reveal>
          </div>
        </div>
      </header>

      {/* MAIN — Form + Offices */}
      <section className="mt-16 md:mt-24 px-6 md:px-12">
        <div className="mx-auto max-w-[1480px] grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-12">
          <div className="lg:col-span-8">
            <Reveal>
              <ContactForm />
            </Reveal>
          </div>

          <aside className="lg:col-span-4 flex flex-col gap-6">
            <Reveal>
              <div className="border border-ink p-6 md:p-7 bg-paper-dark">
                <p className="num-marker text-stone mb-3">Direct</p>
                <ul className="space-y-3 text-sm">
                  <li className="flex flex-col">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone">General</span>
                    <a href="mailto:office@raze.estate" className="text-ink hover:text-vermillion lowercase tracking-tight transition-colors">
                      office@raze.estate
                    </a>
                  </li>
                  <li className="flex flex-col">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone">Press</span>
                    <a href="mailto:press@raze.estate" className="text-ink hover:text-vermillion lowercase tracking-tight transition-colors">
                      press@raze.estate
                    </a>
                  </li>
                  <li className="flex flex-col">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone">Studio referrals</span>
                    <a href="mailto:studio@raze.estate" className="text-ink hover:text-vermillion lowercase tracking-tight transition-colors">
                      studio@raze.estate
                    </a>
                  </li>
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="border border-ink p-6 md:p-7">
                <p className="num-marker text-stone mb-3">Hours</p>
                <ul className="space-y-2 text-sm">
                  <li className="flex justify-between border-b border-ink/15 pb-2"><span className="text-ink">Monday – Friday</span><span className="font-mono text-[11px] text-stone">09:00 – 19:00 local</span></li>
                  <li className="flex justify-between border-b border-ink/15 pb-2"><span className="text-ink">Saturday</span><span className="font-mono text-[11px] text-stone">10:00 – 17:00 local</span></li>
                  <li className="flex justify-between"><span className="text-ink">Emergency</span><span className="font-mono text-[11px] text-vermillion">24 / 365 · principal lines</span></li>
                </ul>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      {/* OFFICES */}
      <section className="mt-24 md:mt-36 px-6 md:px-12">
        <div className="mx-auto max-w-[1480px]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-end mb-12 md:mb-16">
            <div className="md:col-span-7">
              <Reveal>
                <p className="num-marker text-stone mb-5">Offices · 14 cities</p>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="display-lg text-[clamp(2rem,5vw,4rem)] tracking-[-0.038em] leading-[0.94]">
                  We are in <span className="editorial italic text-vermillion">eight time zones.</span>
                </h2>
              </Reveal>
            </div>
            <div className="md:col-span-5 md:pl-8 md:border-l md:border-ink/15">
              <Reveal delay={0.1}>
                <p className="text-ink/70 leading-relaxed">
                  RAZE maintains physical offices in 14 cities. Below: the eight regional headquarters. The remaining six are private residences working under a director&apos;s name.
                </p>
              </Reveal>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-ink border border-ink">
            {OFFICES.map((office, i) => (
              <Reveal key={office.city} delay={i * 0.04}>
                <div className="bg-paper p-6 md:p-7 hover:bg-paper-dark transition-colors duration-300 min-h-[200px] flex flex-col">
                  <div className="flex items-baseline justify-between mb-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone">Office / {String(i + 1).padStart(2, "0")}</span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-vermillion">since {office.since}</span>
                  </div>
                  <h3 className="display-lg text-[clamp(1.6rem,2.6vw,2.2rem)] tracking-[-0.035em] leading-[0.96] mb-3">
                    {office.city}
                  </h3>
                  <address className="not-italic text-sm text-ink/75 leading-relaxed">
                    {office.line1}<br />
                    {office.line2}<br />
                    {office.country}
                  </address>
                  <a href={`tel:${office.phone.replace(/\s/g, "")}`} className="font-mono text-[12px] tracking-tight text-ink hover:text-vermillion transition-colors mt-auto pt-4 border-t border-ink/15">
                    {office.phone}
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA bar */}
      <section className="mt-20 md:mt-32 px-6 md:px-12">
        <div className="mx-auto max-w-[1480px] border-y border-ink py-10 md:py-14 text-center">
          <Reveal>
            <p className="editorial italic text-[clamp(1.6rem,3vw,2.4rem)] leading-tight max-w-3xl mx-auto text-ink">
              &ldquo;The first conversation is by phone, or at our office in your nearest city. Bring nothing. Decide nothing.&rdquo;
            </p>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-stone">
              — Anouk Vermeer, founding director
            </p>
          </Reveal>
        </div>
      </section>
    </article>
  );
}
