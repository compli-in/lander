"use client";

import { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Fades and lifts its children into place the first time they scroll into view. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** The small numbered label above a section title. */
export function Label({ children, index }: { children: ReactNode; index?: string }) {
  return (
    <p className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[color:var(--text-muted)]">
      {index && <span className="text-[color:var(--text-dim)]">{index}</span>}
      {index && <span className="h-px w-8 bg-[color:var(--hair-strong)]" aria-hidden="true" />}
      {children}
    </p>
  );
}

/** Section heading: label, serif title and one supporting paragraph. */
export function Heading({ index, label, title, children }: { index?: string; label: string; title: ReactNode; children?: ReactNode }) {
  return (
    <Reveal className="mb-14 max-w-3xl">
      <Label index={index}>{label}</Label>
      <h2 className="display text-4xl text-[color:var(--text)] sm:text-5xl lg:text-[56px]">{title}</h2>
      {children && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[color:var(--text-dim)]">{children}</p>}
    </Reveal>
  );
}

/** The frame around a product screen: a title bar and the screen itself. */
export function Window({ title, right, children, className = "" }: { title: string; right?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={`window ${className}`}>
      <div className="flex h-10 items-center justify-between border-b border-[color:var(--hair)] px-4">
        <div className="flex items-center gap-3">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          </span>
          <span className="text-xs text-[color:var(--text-muted)]">{title}</span>
        </div>
        {right && <div className="text-xs text-[color:var(--text-muted)]">{right}</div>}
      </div>
      {children}
    </div>
  );
}

export type Status = "pass" | "fail" | "unknown" | "pending";

const STATUS: Record<Status, { color: string; label: string }> = {
  pass: { color: "var(--pass)", label: "Satisfied" },
  fail: { color: "var(--high)", label: "Failing" },
  unknown: { color: "var(--text-muted)", label: "No data" },
  pending: { color: "var(--med)", label: "Awaiting approval" },
};

/** A status with its colour and its word; colour is never the only signal. */
export function StatusPill({ status, children }: { status: Status; children?: ReactNode }) {
  const s = STATUS[status];
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[color:var(--hair)] px-2 py-0.5 text-[11px]" style={{ color: s.color }}>
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: s.color }} aria-hidden="true" />
      {children ?? s.label}
    </span>
  );
}

/**
 * The Compli logo: three bars filled to different lengths.
 *
 * @param className - sizing classes for the svg
 * @returns the logo as an inline svg
 */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect x="6" y="10" width="28" height="5" rx="2.5" fill="#26262b" />
      <rect x="6" y="10" width="22" height="5" rx="2.5" fill="#0EA5E9" />
      <rect x="6" y="18" width="28" height="5" rx="2.5" fill="#26262b" />
      <rect x="6" y="18" width="26" height="5" rx="2.5" fill="#0EA5E9" opacity="0.7" />
      <rect x="6" y="26" width="28" height="5" rx="2.5" fill="#26262b" />
      <rect x="6" y="26" width="18" height="5" rx="2.5" fill="#0EA5E9" opacity="0.45" />
    </svg>
  );
}

/** The mark that says an agent did something. */
export function AgentMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={`h-3.5 w-3.5 ${className}`} aria-hidden="true">
      <path d="M8 1.5 9.6 6.4 14.5 8 9.6 9.6 8 14.5 6.4 9.6 1.5 8 6.4 6.4Z" fill="currentColor" />
    </svg>
  );
}
