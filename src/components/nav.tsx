"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Properties", href: "/properties" },
  { label: "Services", href: "/services" },
  { label: "Agents", href: "/agents" },
  { label: "Journal", href: "/journal" },
  { label: "About", href: "/about" },
];

const MENU_LINKS = [
  { label: "Properties", href: "/properties", index: "01" },
  { label: "Services", href: "/services", index: "02" },
  { label: "Agents", href: "/agents", index: "03" },
  { label: "Journal", href: "/journal", index: "04" },
  { label: "About", href: "/about", index: "05" },
  { label: "Tools — Valuation", href: "/tools/valuation", index: "06" },
  { label: "Tools — Mortgage", href: "/tools/mortgage", index: "07" },
  { label: "Contact", href: "/contact", index: "08" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Floating brutalist nav bar */}
      <header className="fixed top-4 left-4 right-4 z-50 md:top-6 md:left-6 md:right-6">
        <div
          className={cn(
            "mx-auto flex items-center justify-between transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
            "rounded-full border border-ink bg-paper/80 backdrop-blur-xl",
            "px-4 py-2 md:px-5 md:py-2.5",
            scrolled ? "shadow-[0_8px_32px_-12px_rgba(0,0,0,0.18)]" : "shadow-none",
            "max-w-[1480px]"
          )}
        >
          <Link
            href="/"
            className="group flex items-center gap-2.5"
            aria-label="RAZE — home"
          >
            <Logo />
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone hidden sm:inline">
              Estate
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group relative px-3 py-1.5 text-[13px] tracking-tight text-ink/80 transition-colors duration-300 hover:text-ink"
              >
                {link.label}
                <span className="absolute left-3 right-3 -bottom-px h-px origin-left scale-x-0 bg-ink transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="raze-btn group hidden md:flex items-center gap-2 rounded-full bg-ink py-1.5 pl-4 pr-1.5 text-[13px] text-paper hover:bg-vermillion"
            >
              <span className="tracking-tight">Private Viewing</span>
              <span className="grid place-items-center w-7 h-7 rounded-full bg-paper/15 text-paper transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5">
                <ArrowUpRight />
              </span>
            </Link>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="group grid place-items-center w-9 h-9 rounded-full border border-ink hover:bg-ink hover:text-paper transition-colors duration-300"
            >
              <BurgerLines open={false} />
            </button>
          </div>
        </div>
      </header>

      {/* Full overlay menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as const }}
            className="fixed inset-0 z-[60] bg-paper"
          >
            <div className="paper-grain" aria-hidden="true" />

            {/* Top bar inside menu */}
            <div className="absolute top-4 left-4 right-4 md:top-6 md:left-6 md:right-6 flex items-center justify-between">
              <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-2.5">
                <Logo />
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone">
                  Estate
                </span>
              </Link>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="grid place-items-center w-10 h-10 rounded-full border border-ink hover:bg-ink hover:text-paper transition-colors duration-300"
              >
                <BurgerLines open={true} />
              </button>
            </div>

            {/* Menu content */}
            <div className="h-full w-full px-6 md:px-12 lg:px-20 pt-28 md:pt-32 pb-12 flex flex-col">
              <div className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-10">
                <div className="md:col-span-8 flex flex-col">
                  <p className="num-marker text-stone mb-8">Index / Navigate</p>
                  <ul className="space-y-1">
                    {MENU_LINKS.map((l, i) => (
                      <motion.li
                        key={l.href}
                        initial={{ y: 28, opacity: 0, filter: "blur(8px)" }}
                        animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                        transition={{
                          delay: 0.08 + i * 0.04,
                          duration: 0.7,
                          ease: [0.16, 1, 0.3, 1] as const,
                        }}
                      >
                        <Link
                          href={l.href}
                          onClick={() => setOpen(false)}
                          className="group flex items-baseline gap-6 py-2 border-b border-ink/15 hover:border-ink transition-colors"
                        >
                          <span className="font-mono text-xs text-stone group-hover:text-vermillion transition-colors">
                            {l.index}
                          </span>
                          <span className="display-lg text-[clamp(2.4rem,7vw,5.5rem)] text-ink group-hover:tracking-[-0.04em] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
                            {l.label}
                          </span>
                          <span className="ml-auto opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] text-ink">
                            <ArrowRight />
                          </span>
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <aside className="md:col-span-4 flex flex-col gap-8 md:pl-8 md:border-l md:border-ink/15">
                  <div>
                    <p className="num-marker text-stone mb-3">Offices</p>
                    <ul className="space-y-2 text-sm">
                      <li className="flex justify-between"><span>Amsterdam</span><span className="font-mono text-xs text-stone">+31 20 308 4720</span></li>
                      <li className="flex justify-between"><span>New York</span><span className="font-mono text-xs text-stone">+1 212 419 0091</span></li>
                      <li className="flex justify-between"><span>London</span><span className="font-mono text-xs text-stone">+44 20 7458 1100</span></li>
                      <li className="flex justify-between"><span>Tokyo</span><span className="font-mono text-xs text-stone">+81 3 6427 9018</span></li>
                      <li className="flex justify-between"><span>Dubai</span><span className="font-mono text-xs text-stone">+971 4 568 9012</span></li>
                    </ul>
                  </div>

                  <div>
                    <p className="num-marker text-stone mb-3">Currently</p>
                    <p className="text-sm leading-relaxed text-ink/80">
                      147 active mandates / 38 cities / 26 directors. The Q1 2026 dossier is now circulating. To request, message your director.
                    </p>
                  </div>

                  <Link
                    href="/contact"
                    onClick={() => setOpen(false)}
                    className="raze-btn group mt-auto inline-flex items-center justify-between gap-2 rounded-full bg-ink py-3 pl-5 pr-2 text-paper hover:bg-vermillion transition-colors"
                  >
                    <span className="text-sm tracking-tight">Request Private Viewing</span>
                    <span className="grid place-items-center w-9 h-9 rounded-full bg-paper/15 transition-transform duration-300 group-hover:translate-x-0.5">
                      <ArrowUpRight />
                    </span>
                  </Link>
                </aside>
              </div>

              <div className="mt-10 pt-6 border-t border-ink/15 flex flex-col md:flex-row md:items-center justify-between gap-3 text-[11px] font-mono text-stone uppercase tracking-[0.18em]">
                <span>RAZE Estate · founded 2009</span>
                <span>since 2009 · transactions to date · {">"} $11.4B</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Logo() {
  return (
    <span className="display-lg text-[20px] leading-none tracking-[-0.04em] text-ink">
      RAZE
    </span>
  );
}

function BurgerLines({ open }: { open: boolean }) {
  return (
    <span className="relative block w-4 h-4">
      <span
        className={cn(
          "absolute left-0 right-0 h-px bg-current transition-all duration-300 ease-[cubic-bezier(0.85,0,0.15,1)]",
          open ? "top-1/2 rotate-45" : "top-[5px]"
        )}
      />
      <span
        className={cn(
          "absolute left-0 right-0 h-px bg-current transition-all duration-300 ease-[cubic-bezier(0.85,0,0.15,1)]",
          open ? "top-1/2 -rotate-45" : "bottom-[5px]"
        )}
      />
    </span>
  );
}

function ArrowUpRight() {
  return (
    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M3.5 9.5L9.5 3.5" strokeLinecap="square" />
      <path d="M4.5 3.5H9.5V8.5" strokeLinecap="square" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M3 10H17" strokeLinecap="square" />
      <path d="M11 4L17 10L11 16" strokeLinecap="square" />
    </svg>
  );
}
