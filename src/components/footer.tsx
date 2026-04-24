import Link from "next/link";

const COLUMNS = [
  {
    title: "Discover",
    links: [
      { label: "All Properties", href: "/properties" },
      { label: "Penthouses", href: "/properties?kind=Penthouse" },
      { label: "Estates", href: "/properties?kind=Estate" },
      { label: "Villas", href: "/properties?kind=Villa" },
      { label: "Architectural Commissions", href: "/properties?kind=Commission" },
    ],
  },
  {
    title: "Practice",
    links: [
      { label: "Buy", href: "/services#buy" },
      { label: "Sell", href: "/services#sell" },
      { label: "Rent", href: "/services#rent" },
      { label: "Manage", href: "/services#manage" },
      { label: "Architectural Sourcing", href: "/services" },
    ],
  },
  {
    title: "Tools",
    links: [
      { label: "Valuation Calculator", href: "/tools/valuation" },
      { label: "Mortgage Estimator", href: "/tools/mortgage" },
      { label: "Request Dossier", href: "/contact" },
      { label: "Private Viewing", href: "/contact" },
    ],
  },
  {
    title: "Editorial",
    links: [
      { label: "Journal", href: "/journal" },
      { label: "Q1 2026 Market Report", href: "/journal/private-market-q1-2026" },
      { label: "About RAZE", href: "/about" },
      { label: "Directors", href: "/agents" },
    ],
  },
];

const OFFICES = [
  { city: "Amsterdam", line: "Keizersgracht 240", country: "Netherlands" },
  { city: "New York", line: "12 Bond Street, 5F", country: "United States" },
  { city: "London", line: "47 Marylebone Lane", country: "United Kingdom" },
  { city: "Tokyo", line: "Aoyama 3-12-7", country: "Japan" },
  { city: "Dubai", line: "DIFC Gate Building 9", country: "U.A.E." },
  { city: "Lisbon", line: "Rua do Século 109", country: "Portugal" },
];

export function Footer() {
  return (
    <footer className="relative bg-ink text-paper">
      <div className="paper-grain opacity-[0.04]" aria-hidden="true" />

      {/* Newsletter strip */}
      <div className="border-b border-paper/15">
        <div className="mx-auto max-w-[1480px] px-6 md:px-12 py-14 md:py-20 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          <div className="md:col-span-6">
            <p className="num-marker text-paper/60 mb-4">The Dispatch / Quarterly</p>
            <h3 className="display-lg text-[clamp(2rem,5vw,3.6rem)] leading-[0.92] tracking-[-0.035em]">
              The world's most considered residences,
              <span className="editorial text-vermillion italic"> four times a year.</span>
            </h3>
          </div>
          <form className="md:col-span-6 md:pl-8 flex flex-col justify-end gap-4">
            <p className="text-sm text-paper/70 max-w-md">
              Private mandates, architect-attributed acquisitions, and a single page of market commentary. No marketing. Sent on the equinox.
            </p>
            <div className="flex items-end gap-3 border-b border-paper/40 pb-2">
              <label className="flex-1">
                <span className="sr-only">Email address</span>
                <input
                  type="email"
                  required
                  placeholder="full.name@domain.com"
                  className="w-full bg-transparent text-paper placeholder:text-paper/40 py-2 outline-none text-base"
                />
              </label>
              <button
                type="submit"
                className="raze-btn group inline-flex items-center gap-2 rounded-full border border-paper/50 px-4 py-2 text-[13px] hover:bg-paper hover:text-ink transition-colors duration-300"
              >
                Subscribe
                <span className="grid place-items-center w-5 h-5 rounded-full transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowUpRight />
                </span>
              </button>
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/45">
              Approx. 8,400 subscribers · published Q1, Q2, Q3, Q4
            </p>
          </form>
        </div>
      </div>

      {/* Columns */}
      <div className="mx-auto max-w-[1480px] px-6 md:px-12 py-14 md:py-20 grid grid-cols-2 md:grid-cols-12 gap-8 md:gap-12">
        {COLUMNS.map((col) => (
          <div key={col.title} className="md:col-span-2">
            <p className="num-marker text-paper/45 mb-4">{col.title}</p>
            <ul className="space-y-2">
              {col.links.map((l) => (
                <li key={`${col.title}-${l.label}`}>
                  <Link
                    href={l.href}
                    className="group inline-flex items-center text-sm text-paper/85 hover:text-paper transition-colors"
                  >
                    <span className="border-b border-transparent group-hover:border-paper/60 pb-px transition-colors">
                      {l.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="col-span-2 md:col-span-4">
          <p className="num-marker text-paper/45 mb-4">Offices · 06</p>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-paper/85">
            {OFFICES.map((o) => (
              <li key={o.city} className="flex flex-col">
                <span className="text-paper">{o.city}</span>
                <span className="text-paper/55 text-[12px]">{o.line}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Massive wordmark */}
      <div className="px-6 md:px-12 pb-2">
        <h2
          aria-hidden="true"
          className="display-xl select-none text-paper leading-[0.78] tracking-[-0.06em]"
          style={{ fontSize: "clamp(7rem, 24vw, 22rem)" }}
        >
          RAZE
        </h2>
      </div>

      {/* Legal strip */}
      <div className="border-t border-paper/15">
        <div className="mx-auto max-w-[1480px] px-6 md:px-12 py-6 flex flex-col md:flex-row md:items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-paper/55">
          <div className="flex items-center gap-3">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-vermillion ticker-dot" />
            <span>RAZE Estate B.V. · KvK 71028104 · founded MMIX</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <Link href="/about" className="hover:text-paper transition-colors">Imprint</Link>
            <Link href="/about" className="hover:text-paper transition-colors">Privacy</Link>
            <Link href="/about" className="hover:text-paper transition-colors">Terms</Link>
            <Link href="/about" className="hover:text-paper transition-colors">Press</Link>
            <span>© 2009–2026</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function ArrowUpRight() {
  return (
    <svg width="11" height="11" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M3.5 9.5L9.5 3.5" strokeLinecap="square" />
      <path d="M4.5 3.5H9.5V8.5" strokeLinecap="square" />
    </svg>
  );
}
