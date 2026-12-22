"use client";

import { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Fades and lifts children softly on scroll. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.42, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Calm monospace eyebrow label (e.g., 01 / Watch one loop). */
export function Label({ children, index }: { children: ReactNode; index?: string }) {
  return (
    <p className="mb-4 inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.11em] text-[color:var(--text-muted)]">
      {index && <span className="text-[color:var(--accent)]">{index}</span>}
      {index && <span className="text-[#d6cfc5]" aria-hidden="true">/</span>}
      {children}
    </p>
  );
}

/** Section heading: calm regular-weight Geist headline + concise muted subtitle. */
export function Heading({ index, label, title, children }: { index?: string; label: string; title: ReactNode; children?: ReactNode }) {
  return (
    <Reveal className="mb-10 max-w-3xl">
      <Label index={index}>{label}</Label>
      <h2 className="display text-[32px] text-[color:var(--text)] sm:text-[44px] lg:text-[48px]">{title}</h2>
      {children && <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-[color:var(--text-dim)]">{children}</p>}
    </Reveal>
  );
}

/** Clean product window shell. Defaults to light surface with soft stone halo; pass tone="dark" for code/graph. */
export function Window({
  title,
  right,
  children,
  tone = "light",
  className = "",
}: {
  title: string;
  right?: ReactNode;
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  if (tone === "dark") {
    return (
      <div className={`bezel ${className}`}>
        <div className="dark-panel window">
          <div className="flex h-10 items-center justify-between border-b border-[color:var(--hair)] bg-[#11100e] px-4">
            <div className="flex items-center gap-3">
              <span className="flex gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              </span>
              <span className="font-mono text-[11.5px] text-[color:var(--text-muted)]">{title}</span>
            </div>
            {right && <div className="text-xs text-[color:var(--text-muted)]">{right}</div>}
          </div>
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className={`ring-frame ${className}`}>
      <div className="flex h-10 items-center justify-between border-b border-[#e4ddcf] bg-[#fffdf8] px-4">
        <div className="flex items-center gap-3">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#e2dbd2]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#e2dbd2]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#e2dbd2]" />
          </span>
          <span className="font-mono text-[11px] text-[#5c5850]">{title}</span>
        </div>
        {right && <div className="text-xs text-[#5c5850]">{right}</div>}
      </div>
      {children}
    </div>
  );
}

export type Status = "pass" | "fail" | "unknown" | "pending";

const STATUS: Record<Status, { color: string; bg: string; border: string; label: string }> = {
  pass: { color: "#047857", bg: "#ecfdf5", border: "#a7f3d0", label: "Satisfied" },
  fail: { color: "#b91c1c", bg: "#fef2f2", border: "#fecaca", label: "Failing" },
  unknown: { color: "#5c5850", bg: "#f5f5f4", border: "#e7e5e4", label: "No data" },
  pending: { color: "#b45309", bg: "#fffbeb", border: "#fde68a", label: "Awaiting approval" },
};

/** Accessible status pill with color + border + text. */
export function StatusPill({ status, children }: { status: Status; children?: ReactNode }) {
  const s = STATUS[status];
  return (
    <span
      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-medium"
      style={{ color: s.color, backgroundColor: s.bg, borderColor: s.border }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: s.color }} aria-hidden="true" />
      {children ?? s.label}
    </span>
  );
}

const C_PATH = "M171 79 Q165 70 154 70Q144 70 137 82C120 57 89 73 89 98C89 125 120 136 137 113Q151 129 168 117L179 137Q186 150 174 161C157 181 133 190 103 190C49 190 14 154 14 101C14 48 49 12 104 12C137 12 164 24 178 46Q185 56 178 67Z";
const WORD_PATH = "M287 90C267 60 214 72 214 113C214 155 266 167 288 136L269 122C259 136 241 129 241 113C241 97 259 91 269 105Z M288 113A40 40 0 1 1 368 113A40 40 0 1 1 288 113Z M313 113A14.6 16 0 1 1 342.2 113A14.6 16 0 1 1 313 113Z M374 76H400V83C410 70 431 70 441 84C458 64 491 73 491 101V151H465V108Q465 97 456 97Q446 97 446 108V151H419V108Q419 97 410 97Q400 97 400 108V151H374Z M500 76H526V83C545 62 583 75 583 113C583 151 547 164 527 146V178H500Z M526 113C526 91 557 90 557 113C557 136 526 136 526 113Z M590 46H616V151H590Z M626 76H653V151H626Z M712 76H739V151H712Z M751 76H778V82C795 62 831 69 831 101V151H804V109Q804 96 792 96Q779 96 779 109V151H751Z";

export function LogoMark({ className = "", tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  return (
    <svg viewBox="0 0 202 202" className={className} aria-hidden="true">
      <g fill={tone === "light" ? "#111113" : "#FAF6EF"} fillRule="evenodd">
        <path d={C_PATH} />
        <ellipse cx="131.5" cy="96.5" rx="10.2" ry="12.6" />
        <ellipse cx="168.5" cy="95.8" rx="8.3" ry="12" />
      </g>
    </svg>
  );
}

/** Full compli.in lockup (846 x 202 master). The parent link supplies the accessible name. */
export function Logo({ className = "", tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  return (
    <svg viewBox="0 0 846 202" className={className} aria-hidden="true">
      <g fill={tone === "light" ? "#111113" : "#FAF6EF"} fillRule="evenodd">
        <path d={C_PATH} />
        <ellipse cx="131.5" cy="96.5" rx="10.2" ry="12.6" />
        <ellipse cx="168.5" cy="95.8" rx="8.3" ry="12" />
        <path d={WORD_PATH} />
        <circle cx="639.5" cy="55" r="15.2" />
        <circle cx="725.5" cy="55" r="15.2" />
        <circle cx="682" cy="135" r="17.3" fill="#FF6900" />
      </g>
    </svg>
  );
}

/** Rubber-stamp seal: text set around a ring, with a name and a line under it. */
export function Seal({ id, ring, name, line, label, className = "", tilt = -14 }: { id: string; ring: string; name: string; line: string; label: string; className?: string; tilt?: number }) {
  return (
    <svg role="img" aria-label={label} viewBox="0 0 160 160" className={`seal ${className}`} style={{ ["--seal-tilt" as string]: `${tilt}deg` }}>
      <circle cx="80" cy="80" r="74" fill="#fffdf8" fillOpacity="0.85" stroke="#3a36db" strokeWidth="3" />
      <circle cx="80" cy="80" r="50" fill="none" stroke="#3a36db" strokeWidth="1.5" />
      <path id={id} d="M80 80 m-61 0 a61 61 0 1 1 122 0 a61 61 0 1 1 -122 0" fill="none" />
      <text fontFamily="var(--font-geist-mono), monospace" fontSize="11.500" fontWeight="500" letterSpacing="2.600" fill="#3a36db">
        <textPath href={`#${id}`}>{ring}</textPath>
      </text>
      <text x="80" y="76" textAnchor="middle" fontSize="20" fontWeight="600" fill="#3a36db">{name}</text>
      <text x="80" y="96" textAnchor="middle" fontFamily="var(--font-geist-mono), monospace" fontSize={line.length > 10 ? 8.5 : 11} fill="#3a36db">{line}</text>
    </svg>
  );
}
