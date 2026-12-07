"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { HomeScreen } from "./HomeScreen";
import { EASE } from "./ui";

const FRAMEWORKS = ["DPDP Act", "CERT-In", "ISO 27001", "SOC 2"];

/** Headline, calls to action and the product's home screen. */
export function Hero() {
  const reduced = useReducedMotion();
  const enter = (delay: number) => ({
    initial: reduced ? false : ({ opacity: 0, y: 20 } as const),
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease: EASE, delay },
  });

  return (
    <section className="relative overflow-hidden bg-[color:var(--bg)] px-6 pt-36 text-[color:var(--text)]">
      <div className="hairline-grid pointer-events-none absolute inset-x-0 top-0 h-[560px] opacity-60" style={{ maskImage: "linear-gradient(#000, transparent)", WebkitMaskImage: "linear-gradient(#000, transparent)" }} aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl">
        <motion.p {...enter(0)} className="mb-6 font-mono text-[11px] uppercase tracking-[0.14em] text-[color:var(--text-muted)]">
          Agentic compliance · Built in India
        </motion.p>
        <motion.h1 {...enter(0.05)} className="display max-w-4xl text-[52px] sm:text-7xl lg:text-[92px]">
          Compliance that runs itself. <em className="text-[color:var(--text-dim)]">You approve.</em>
        </motion.h1>
        <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <motion.p {...enter(0.15)} className="max-w-xl text-lg leading-relaxed text-[color:var(--text-dim)]">
            Compli keeps a living knowledge graph of your company, from the DPDP Act down to a single database, and puts AI
            agents to work on it. They find the gap, draft the fix and gather the proof.
          </motion.p>
          <motion.div {...enter(0.22)} className="flex shrink-0 flex-wrap items-center gap-3">
            <Link href="#early-access" className="rounded-full bg-[color:var(--text)] px-5 py-2.5 text-sm font-medium text-[color:var(--bg)] transition hover:bg-white">
              Request early access
            </Link>
            <Link href="#story" className="rounded-full border border-[color:var(--hair-strong)] px-5 py-2.5 text-sm text-[color:var(--text-dim)] transition hover:border-white/30 hover:text-[color:var(--text)]">
              Watch it work ↓
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.35 }}
          className="relative mt-16"
        >
          <HomeScreen />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[color:var(--bg)] to-transparent" aria-hidden="true" />
        </motion.div>

        <ul className="relative flex flex-wrap items-center gap-x-10 gap-y-3 border-t border-[color:var(--hair)] py-8 text-sm text-[color:var(--text-muted)]" aria-label="Frameworks covered">
          <li className="font-mono text-[11px] uppercase tracking-[0.14em]">Covers</li>
          {FRAMEWORKS.map((f) => (
            <li key={f} className="text-[color:var(--text-dim)]">{f}</li>
          ))}
          <li>RBI and SEBI next</li>
        </ul>
      </div>
    </section>
  );
}
