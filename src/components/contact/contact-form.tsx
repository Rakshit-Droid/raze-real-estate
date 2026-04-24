"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

type Intent = "viewing" | "dossier" | "sourcing" | "general";

interface FormData {
  intent: Intent;
  name: string;
  email: string;
  phone: string;
  city: string;
  property: string;
  message: string;
  preferredContact: "email" | "phone" | "either";
}

const INTENTS: { key: Intent; label: string; sub: string }[] = [
  { key: "viewing", label: "Private Viewing", sub: "On-site visit, by appointment" },
  { key: "dossier", label: "Request Dossier", sub: "Editorial PDF for a specific property" },
  { key: "sourcing", label: "Architectural Sourcing", sub: "Commission a new residence" },
  { key: "general", label: "General Enquiry", sub: "Anything else" },
];

export function ContactForm() {
  const [data, setData] = useState<FormData>({
    intent: "viewing",
    name: "",
    email: "",
    phone: "",
    city: "",
    property: "",
    message: "",
    preferredContact: "email",
  });
  const [step, setStep] = useState<"form" | "submitting" | "done">("form");

  function update<K extends keyof FormData>(key: K, value: FormData[K]) {
    setData((d) => ({ ...d, [key]: value }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStep("submitting");
    await new Promise((r) => setTimeout(r, 900));
    setStep("done");
  }

  const valid = data.name.trim() && data.email.trim();

  return (
    <div className="border border-ink bg-paper">
      <AnimatePresence mode="wait">
        {step === "form" && (
          <motion.form
            key="form"
            onSubmit={submit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="p-6 md:p-10"
          >
            {/* Intent picker */}
            <fieldset>
              <legend className="num-marker text-stone mb-4">01 / Intent</legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-ink border border-ink">
                {INTENTS.map((opt) => (
                  <label
                    key={opt.key}
                    className={cn(
                      "cursor-pointer p-4 md:p-5 transition-colors duration-300",
                      data.intent === opt.key ? "bg-ink text-paper" : "bg-paper hover:bg-paper-dark"
                    )}
                  >
                    <input
                      type="radio"
                      name="intent"
                      value={opt.key}
                      checked={data.intent === opt.key}
                      onChange={() => update("intent", opt.key)}
                      className="sr-only"
                    />
                    <div className="flex items-baseline justify-between mb-1">
                      <span className="text-base md:text-lg tracking-tight font-medium">
                        {opt.label}
                      </span>
                      {data.intent === opt.key && (
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-vermillion">
                          ✓ Selected
                        </span>
                      )}
                    </div>
                    <p className={cn("text-[12px]", data.intent === opt.key ? "text-paper/70" : "text-stone")}>{opt.sub}</p>
                  </label>
                ))}
              </div>
            </fieldset>

            {/* Personal */}
            <fieldset className="mt-10">
              <legend className="num-marker text-stone mb-6">02 / Identification</legend>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
                <Field
                  label="Full name"
                  required
                  value={data.name}
                  onChange={(v) => update("name", v)}
                  placeholder="A. Vermeer"
                />
                <Field
                  label="Email"
                  required
                  type="email"
                  value={data.email}
                  onChange={(v) => update("email", v)}
                  placeholder="full.name@domain.com"
                />
                <Field
                  label="Telephone (optional)"
                  type="tel"
                  value={data.phone}
                  onChange={(v) => update("phone", v)}
                  placeholder="+31 20 308 4720"
                />
                <Field
                  label="Current city"
                  value={data.city}
                  onChange={(v) => update("city", v)}
                  placeholder="Amsterdam"
                />
              </div>
            </fieldset>

            {/* Property reference */}
            {(data.intent === "viewing" || data.intent === "dossier") && (
              <fieldset className="mt-10">
                <legend className="num-marker text-stone mb-6">03 / Property reference</legend>
                <Field
                  label="Property name or RAZE reference"
                  value={data.property}
                  onChange={(v) => update("property", v)}
                  placeholder="e.g. The Fold Penthouse, RZ-NY-0412"
                />
              </fieldset>
            )}

            {/* Message */}
            <fieldset className="mt-10">
              <legend className="num-marker text-stone mb-6">
                {data.intent === "viewing" || data.intent === "dossier" ? "04" : "03"} / Message
              </legend>
              <label className="block">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone">Your message</span>
                <textarea
                  rows={5}
                  value={data.message}
                  onChange={(e) => update("message", e.target.value)}
                  placeholder={
                    data.intent === "sourcing"
                      ? "Brief description of the residence, region, and timeline."
                      : data.intent === "viewing"
                      ? "Preferred dates, party size, any specific access requirements."
                      : "Anything we should know."
                  }
                  className="raze-input mt-2 resize-y min-h-[140px] text-base"
                />
              </label>
            </fieldset>

            {/* Preferred contact */}
            <fieldset className="mt-10">
              <legend className="num-marker text-stone mb-4">
                {data.intent === "viewing" || data.intent === "dossier" ? "05" : "04"} / Preferred reply
              </legend>
              <div className="flex flex-wrap gap-2">
                {(["email", "phone", "either"] as const).map((opt) => (
                  <button
                    type="button"
                    key={opt}
                    onClick={() => update("preferredContact", opt)}
                    className={cn(
                      "raze-btn px-4 py-2 text-[13px] tracking-tight border border-ink rounded-full transition-colors duration-300 capitalize",
                      data.preferredContact === opt
                        ? "bg-ink text-paper"
                        : "bg-paper text-ink hover:bg-ink/10"
                    )}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </fieldset>

            {/* Submit row */}
            <div className="mt-12 pt-6 border-t border-ink flex flex-col md:flex-row md:items-center justify-between gap-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone max-w-md">
                We reply within 12 hours · 7 days a week · GMT. No marketing — your details are used only for the conversation you have requested.
              </p>
              <button
                type="submit"
                disabled={!valid}
                className={cn(
                  "raze-btn group inline-flex items-center justify-between gap-3 rounded-full pl-6 pr-2 py-3 text-[15px] tracking-tight transition-colors duration-300 min-w-[280px]",
                  valid
                    ? "bg-ink text-paper hover:bg-vermillion"
                    : "bg-ink/30 text-paper/70 cursor-not-allowed"
                )}
              >
                Submit enquiry
                <span className="grid place-items-center w-9 h-9 rounded-full bg-paper/15 group-hover:translate-x-0.5 transition-transform">
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="1.4">
                    <path d="M3.5 9.5L9.5 3.5" strokeLinecap="square" />
                    <path d="M4.5 3.5H9.5V8.5" strokeLinecap="square" />
                  </svg>
                </span>
              </button>
            </div>
          </motion.form>
        )}

        {step === "submitting" && (
          <motion.div
            key="submitting"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="p-12 md:p-20 grid place-items-center min-h-[420px]"
          >
            <div className="flex flex-col items-center gap-6">
              <div className="relative w-12 h-12">
                <span className="absolute inset-0 border border-ink rounded-full" />
                <span className="absolute inset-0 border-2 border-vermillion border-t-transparent rounded-full animate-spin" />
              </div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone">
                Routing to your director…
              </p>
            </div>
          </motion.div>
        )}

        {step === "done" && (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as const }}
            className="p-8 md:p-16 text-center min-h-[420px] flex flex-col justify-center"
          >
            <div className="mx-auto w-12 h-12 rounded-full border border-vermillion text-vermillion grid place-items-center mb-6">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M4 10L8.5 14.5L16 6" strokeLinecap="square" />
              </svg>
            </div>
            <h3 className="display-lg text-[clamp(2rem,4vw,3.4rem)] tracking-[-0.035em] leading-[0.96]">
              Received.
              <br />
              <span className="editorial italic text-vermillion">A director will be in touch.</span>
            </h3>
            <p className="mt-6 max-w-lg mx-auto text-ink/75 leading-relaxed">
              Your enquiry has been routed to the appropriate regional director, based on your intent and current city. Expect a personal reply within twelve hours, by your preferred contact method.
            </p>
            <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-stone">
              Reference / RZ-{Math.floor(Math.random() * 9000 + 1000)}-Q2 · {new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
            </p>
            <button
              onClick={() => setStep("form")}
              className="raze-btn mt-8 self-center inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] border border-ink hover:bg-ink hover:text-paper transition-colors"
            >
              Submit another enquiry
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone">
        {label} {required && <span className="text-vermillion">·</span>}
      </span>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="raze-input mt-2 text-base"
      />
    </label>
  );
}
