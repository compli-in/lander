"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { faqs } from "@/data/faq";
import { socialLinks } from "@/data/social";
import { EarlyAccessForm } from "@/components/EarlyAccessForm";
import { EASE } from "@/components/ui";

/* ------------------------------------------------------------------ */
/* Shared bits                                                          */
/* ------------------------------------------------------------------ */

/**
 * Fades its children up once they scroll into view.
 *
 * @param props.children - What to reveal
 * @param props.delay - Seconds to wait first
 * @param props.className - Classes for the wrapper
 * @returns The wrapper
 */
function Rise({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** A section title, centred, with one line under it. */
function Title({ title, sub }: { title: React.ReactNode; sub?: React.ReactNode }) {
  return (
    <Rise className="mx-auto max-w-2xl text-center">
      <h2 className="text-[34px] leading-[1.08] font-bold tracking-[-0.035em] text-[#111113] sm:text-[44px]">{title}</h2>
      {sub && <p className="mx-auto mt-4 max-w-xl text-[16px] leading-[1.6] text-[#5c5c62] sm:text-[17px]">{sub}</p>}
    </Rise>
  );
}

const PILL_DARK =
  "inline-flex h-12 items-center justify-center rounded-full bg-[#111113] px-6 text-[15px] font-semibold text-white transition hover:bg-[#2a2a2e]";
const PILL_LIGHT =
  "inline-flex h-12 items-center justify-center rounded-full border border-[#e7e3dc] bg-white px-6 text-[15px] font-semibold text-[#111113] shadow-[0_1px_2px_rgba(17,17,19,0.04)] transition hover:border-[#cfc9bf]";

/** The soft floating card every product fragment sits in. */
const FLOAT = "rounded-[20px] border border-[#ece8e1] bg-white shadow-[0_1px_2px_rgba(17,17,19,0.04),0_24px_48px_-24px_rgba(17,17,19,0.22)]";

/** Oho's head as a small round avatar, for messages. */
function OhoAvatar({ size = 36 }: { size?: number }) {
  return (
    <span className="flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#111113]" style={{ width: size, height: size }}>
      <Image src="/brand/oho/Oho-front.webp" alt="" width={size * 2} height={size * 2} className="h-[120%] w-[120%] max-w-none object-cover object-top" />
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Nav                                                                  */
/* ------------------------------------------------------------------ */

const LINKS = [
  { href: "#how", label: "How it works" },
  { href: "#product", label: "Product" },
  { href: "#frameworks", label: "Frameworks" },
  { href: "#guides", label: "Guides" },
  { href: "#faq", label: "FAQ" },
];

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors ${scrolled ? "border-b border-[#ece8e1] bg-[#fcfbf8]/85 backdrop-blur-md" : "bg-transparent"}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4 sm:px-6">
        <Link href="/" aria-label="Compli home">
          <Image src="/brand/compli-ink.svg" alt="compli.in" width={112} height={28} priority className="h-[24px] w-auto" />
        </Link>
        <nav aria-label="Main" className="ml-auto hidden md:block">
          <ul className="flex items-center gap-1">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="rounded-full px-3.5 py-2 text-[14.5px] font-medium text-[#343438] transition hover:bg-[#f1eee8] hover:text-[#111113]">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link href="#early-access" className="ml-auto inline-flex h-10 items-center rounded-full bg-[#111113] px-4.5 text-[14px] font-semibold text-white transition hover:bg-[#2a2a2e] md:ml-2">
          Get early access
        </Link>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Framework seals                                                      */
/* ------------------------------------------------------------------ */

/** Rounds a coordinate so the server and browser draw the same number. */
const r2 = (n: number) => Math.round(n * 100) / 100;

type SealShape = "shield" | "globe" | "hex" | "ring" | "doc";

const FRAMEWORKS: { name: string; top: string; mid: string; bottom?: string; shape: SealShape; india?: boolean }[] = [
  { name: "DPDP Act", top: "DPDP", mid: "2023", shape: "ring", india: true },
  { name: "CERT-In", top: "CERT-In", mid: "2022", shape: "ring", india: true },
  { name: "RBI for NBFCs", top: "RBI", mid: "NBFC", shape: "doc", india: true },
  { name: "RBI for banks", top: "RBI", mid: "BANKS", shape: "doc", india: true },
  { name: "SEBI CSCRF", top: "SEBI", mid: "CSCRF", shape: "hex", india: true },
  { name: "ISO 27001", top: "ISO", mid: "27001", shape: "globe" },
  { name: "SOC 2", top: "SOC 2", mid: "I · II", shape: "shield" },
  { name: "PCI DSS", top: "PCI", mid: "DSS", shape: "shield" },
  { name: "GDPR", top: "GDPR", mid: "EU", shape: "hex" },
  { name: "HIPAA", top: "HIPAA", mid: "US", shape: "doc" },
];

/**
 * An original line-art seal for a framework: shields for attestations,
 * globes for ISO, hexagons for regulations, rings for Indian law.
 */
function SealIcon({ top, mid, shape }: { top: string; mid: string; shape: SealShape }) {
  const stroke = "#111113";
  const outline = (() => {
    switch (shape) {
      case "shield":
        return <path d="M32 5 54 12v17c0 14-9 24-22 30C19 53 10 43 10 29V12z" fill="white" stroke={stroke} strokeWidth="1.6" />;
      case "globe":
        return (
          <g fill="none" stroke={stroke} strokeWidth="1.4">
            <circle cx="32" cy="32" r="26" fill="white" />
            <ellipse cx="32" cy="32" rx="12" ry="26" />
            <path d="M6 32h52M10 19h44M10 45h44" />
          </g>
        );
      case "hex":
        return (
          <g>
            <path d="M32 5 55 18.5v27L32 59 9 45.5v-27z" fill="white" stroke={stroke} strokeWidth="1.6" />
            {Array.from({ length: 12 }, (_, i) => {
              const a = (i * 30 * Math.PI) / 180;
              return <circle key={i} cx={r2(32 + 20 * Math.cos(a))} cy={r2(32 + 20 * Math.sin(a))} r="0.9" fill={stroke} />;
            })}
          </g>
        );
      case "doc":
        return (
          <g fill="white" stroke={stroke} strokeWidth="1.6">
            <path d="M16 6h24l10 10v42H16z" />
            <path d="M40 6v10h10" fill="none" />
          </g>
        );
      default:
        return (
          <g fill="none" stroke={stroke}>
            <circle cx="32" cy="32" r="26" fill="white" strokeWidth="1.6" />
            <circle cx="32" cy="32" r="21" strokeWidth="0.9" strokeDasharray="1.6 2.4" />
            {Array.from({ length: 24 }, (_, i) => {
              const a = (i * 15 * Math.PI) / 180;
              return <line key={i} x1={r2(32 + 27.5 * Math.cos(a))} y1={r2(32 + 27.5 * Math.sin(a))} x2={r2(32 + 30 * Math.cos(a))} y2={r2(32 + 30 * Math.sin(a))} strokeWidth="1" />;
            })}
          </g>
        );
    }
  })();
  return (
    <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
      {outline}
      {shape === "globe" && <rect x="17" y="22" width="30" height="21" rx="4" fill="white" stroke="#111113" strokeWidth="1.2" />}
      <text x="32" y={shape === "doc" ? 32 : 30} textAnchor="middle" fontSize={top.length > 5 ? 7.5 : 9} fontWeight="700" fill={stroke} fontFamily="var(--font-dm-sans), sans-serif">
        {top}
      </text>
      <text x="32" y={shape === "doc" ? 42 : 40} textAnchor="middle" fontSize="6" fill="#5c5c62" letterSpacing="0.4" fontFamily="var(--font-geist-mono), monospace">
        {mid}
      </text>
    </svg>
  );
}

function SealGrid() {
  return (
    <div className="mx-auto grid max-w-[960px] grid-cols-2 border-t border-l border-[#ece8e1] sm:grid-cols-5">
      {FRAMEWORKS.map((f, i) => (
        <Rise key={f.name} delay={0.03 * i} className="border-r border-b border-[#ece8e1]">
          <div className="group flex flex-col items-center gap-3 px-3 py-7 transition-colors hover:bg-white">
            <span className="transition-transform duration-300 group-hover:-rotate-6">
              <SealIcon top={f.top} mid={f.mid} shape={f.shape} />
            </span>
            <span className="flex items-center gap-1.5 text-[13.5px] font-medium text-[#343438]">
              {f.name}
              {f.india && <span className="h-1.5 w-1.5 rounded-full bg-[#ff6900]" title="Indian regulation" aria-label="Indian regulation" />}
            </span>
          </div>
        </Rise>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                 */
/* ------------------------------------------------------------------ */

function Hero() {
  const reduced = useReducedMotion();
  const enter = (delay: number) => ({
    initial: reduced ? false : ({ opacity: 0, y: 14 } as const),
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: EASE, delay },
  });
  return (
    <section className="relative isolate overflow-hidden px-4 pt-32 pb-20 sm:px-6 sm:pt-40">
      {/* Soft orange light and a faint grid, faded at the edges */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "radial-gradient(40% 38% at 50% 22%, rgba(255,105,0,0.13), transparent 70%), radial-gradient(28% 30% at 50% 30%, rgba(255,196,140,0.20), transparent 70%)" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-70"
        style={{
          backgroundImage: "linear-gradient(#ece8e1 1px, transparent 1px), linear-gradient(90deg, #ece8e1 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(55% 50% at 50% 35%, #000, transparent)",
          WebkitMaskImage: "radial-gradient(55% 50% at 50% 35%, #000, transparent)",
        }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-4xl text-center">
        <motion.p {...enter(0)} className="inline-flex items-center gap-2 rounded-full border border-[#ece8e1] bg-white px-3.5 py-1.5 text-[13.5px] text-[#343438] shadow-[0_1px_2px_rgba(17,17,19,0.04)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ff6900]" aria-hidden="true" />
          Built in India · Hosted in Mumbai
        </motion.p>
        <motion.p {...enter(0.03)} className="mt-6 text-[14px] font-medium tracking-[-0.005em] text-[#5c5c62]">
          DPDP, CERT-In, ISO 27001 and SOC 2 compliance for Indian companies
        </motion.p>
        <motion.h1 {...enter(0.05)} className="mt-3 text-[52px] leading-[0.98] font-bold tracking-[-0.045em] text-[#111113] sm:text-[80px]">
          Compliance,
          <br />
          handled.
        </motion.h1>
        <motion.p {...enter(0.1)} className="mx-auto mt-6 max-w-[560px] text-[17px] leading-[1.6] text-[#5c5c62] sm:text-[18px]">
          AI agents collect the evidence from your tools. Our specialists fix the gaps and write your policies. You approve, and stay audit-ready for DPDP, CERT-In, ISO 27001 and SOC 2.
        </motion.p>
        <motion.div {...enter(0.15)} className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="#early-access" className={PILL_DARK}>
            Get early access
          </Link>
          <Link href="#how" className={PILL_LIGHT}>
            See how it works
          </Link>
        </motion.div>
      </div>

      <div id="frameworks" className="mt-20 scroll-mt-24">
        <SealGrid />
        <p className="mt-5 text-center text-[13px] text-[#5c5c62]">
          <span className="font-medium text-[#111113]">10 frameworks</span> · 870 requirements · one shared set of 190 controls
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Connectors strip                                                     */
/* ------------------------------------------------------------------ */

const CONNECTORS = ["aws", "microsoftazure", "google", "github", "gitlab", "okta", "jira", "slack", "linear", "snyk", "microsoftteams", "crowdstrike"];

function Connectors() {
  const reduced = useReducedMotion();
  const row = [...CONNECTORS, ...CONNECTORS];
  return (
    <section aria-label="Tools Compli connects to" className="px-4 pb-24 sm:px-6">
      <p className="text-center text-[14px] text-[#5c5c62]">Reads the tools you already run, with read-only access</p>
      <div
        className="relative mx-auto mt-8 max-w-5xl overflow-hidden"
        style={{ maskImage: "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)", WebkitMaskImage: "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)" }}
      >
        <motion.ul
          className="flex w-max items-center gap-14"
          animate={reduced ? undefined : { x: ["0%", "-50%"] }}
          transition={{ duration: 40, ease: "linear", repeat: Infinity }}
        >
          {row.map((c, i) => (
            <li key={`${c}-${i}`} className="shrink-0 opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0">
              <Image src={`/brand/connectors/${c}.svg`} alt={i < CONNECTORS.length ? c : ""} width={28} height={28} className="h-7 w-7" />
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* How it works                                                         */
/* ------------------------------------------------------------------ */

const STEPS = [
  {
    n: "01",
    title: "Connect",
    body: "Give Compli read-only access to your cloud, identity, HR and code tools. In about ten minutes you see what is met, what is not, and the proof behind each answer.",
  },
  {
    n: "02",
    title: "Close the gaps",
    body: "Agents draft each fix and each missing policy. Our specialists review them with you, and nothing changes until a named person on your team approves.",
  },
  {
    n: "03",
    title: "Stay ready",
    body: "Compli keeps checking in the background, refreshes evidence before it expires, and only taps you when something genuinely needs a decision.",
  },
];

function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-20 px-4 py-24 sm:px-6">
      <Title title="From gaps to green" sub="Three steps. Most of the work happens without you." />
      <div className="relative mx-auto mt-14 max-w-5xl">
        <div className="absolute top-[7px] right-0 left-0 hidden h-px bg-[#ece8e1] md:block" aria-hidden="true" />
        <Rise className="absolute top-[7px] left-0 hidden h-px w-1/3 bg-[#111113] md:block">
          <span className="sr-only">Progress</span>
        </Rise>
        <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
          {STEPS.map((s, i) => (
            <Rise key={s.n} delay={0.08 * i}>
              <li className="relative">
                <span className={`relative z-10 block h-[15px] w-[15px] rounded-full border-2 ${i === 0 ? "border-[#111113] bg-[#111113]" : "border-[#cfc9bf] bg-[#fcfbf8]"}`} aria-hidden="true" />
                <p className="mt-6 font-mono text-[12px] text-[#5c5c62]">{s.n}</p>
                <h3 className="mt-1 text-[20px] font-semibold tracking-[-0.02em] text-[#111113]">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-[1.65] text-[#5c5c62]">{s.body}</p>
              </li>
            </Rise>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Product fragments                                                    */
/* ------------------------------------------------------------------ */

const AGENT_NOTES = [
  { who: "Evidence agent", what: "Refreshed branch-protection proof for 31 repositories." },
  { who: "Scanner", what: "Checked 214 AWS resources in ap-south-1. Two new findings." },
  { who: "Discovery agent", what: "Found PAN numbers in one S3 bucket. Marked it as personal data." },
  { who: "Policy agent", what: "Your Access Control Policy: 5 of 6 promises hold." },
];

/** A notification that changes every few seconds, like work happening off screen. */
function AgentNote() {
  const [i, setI] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const t = setInterval(() => setI((n) => (n + 1) % AGENT_NOTES.length), 3200);
    return () => clearInterval(t);
  }, [reduced]);
  const note = AGENT_NOTES[i];
  return (
    <div className="relative w-full max-w-[380px]">
      <div className={`${FLOAT} absolute inset-x-6 top-3 h-full opacity-50`} aria-hidden="true" />
      <motion.div key={i} initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: EASE }} className={`${FLOAT} relative flex gap-3 p-4`}>
        <OhoAvatar />
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-[14px] font-semibold text-[#111113]">{note.who}</p>
            <p className="font-mono text-[11.5px] text-[#8b877f]">just now</p>
          </div>
          <p className="mt-0.5 text-[14px] leading-snug text-[#343438]">{note.what}</p>
        </div>
      </motion.div>
    </div>
  );
}

function Connecting() {
  const reduced = useReducedMotion();
  return (
    <div className={`${FLOAT} w-full max-w-[400px] p-5`}>
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#111113]">
          <Image src="/brand/symbol-reverse.svg" alt="" width={20} height={20} className="h-5 w-5" />
        </span>
        <span className="flex gap-1" aria-hidden="true">
          {[0, 1, 2].map((d) => (
            <motion.span
              key={d}
              className="h-1.5 w-1.5 rounded-full bg-[#cfc9bf]"
              animate={reduced ? undefined : { opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: d * 0.2 }}
            />
          ))}
        </span>
        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#ece8e1] bg-white">
          <Image src="/brand/connectors/aws.svg" alt="AWS" width={22} height={22} className="h-5.5 w-5.5" />
        </span>
      </div>
      <p className="mt-5 text-[15px] font-semibold text-[#111113]">Reading your AWS account</p>
      <p className="mt-0.5 text-[13.5px] text-[#5c5c62]">ap-south-1 · IAM, S3, RDS, security groups</p>
      <div className="mt-5 grid grid-cols-5 gap-1.5">
        {[0, 1, 2, 3, 4].map((b) => (
          <motion.span
            key={b}
            className="h-1 rounded-full bg-[#ece8e1]"
            animate={reduced ? undefined : { backgroundColor: ["#ece8e1", "#ff6900", "#ff6900"] }}
            transition={{ duration: 5, repeat: Infinity, delay: b * 0.8, times: [0, 0.1, 1] }}
          />
        ))}
      </div>
    </div>
  );
}

function TrustPage() {
  const rows = [
    { name: "ISO 27001 certificate", action: "Request access", locked: true },
    { name: "SOC 2 Type II report", action: "Request access", locked: true },
    { name: "DPDP privacy notice", action: "Download", locked: false },
  ];
  return (
    <div className={`${FLOAT} w-full max-w-[400px] overflow-hidden`}>
      <p className="border-b border-[#ece8e1] bg-[#faf8f4] px-5 py-3 font-mono text-[11px] tracking-[0.08em] text-[#5c5c62] uppercase">Security documents</p>
      <ul>
        {rows.map((r) => (
          <li key={r.name} className="flex items-center justify-between gap-3 border-b border-[#f1eee8] px-5 py-3.5 last:border-0">
            <span className="text-[14px] font-medium text-[#111113]">{r.name}</span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ece8e1] px-3 py-1 text-[12.5px] text-[#343438]">
              {r.locked ? (
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="5" y="11" width="14" height="10" rx="2" />
                  <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                </svg>
              ) : (
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M12 4v12M6 10l6 6 6-6M5 20h14" />
                </svg>
              )}
              {r.action}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SlackAsk() {
  const [answered, setAnswered] = useState(false);
  return (
    <div className={`${FLOAT} w-full max-w-[420px] p-4`}>
      <div className="flex gap-3">
        <OhoAvatar />
        <div className="min-w-0 flex-1">
          <p className="flex items-baseline gap-2 text-[14px]">
            <span className="font-semibold text-[#111113]">Compli</span>
            <span className="rounded bg-[#f1eee8] px-1 text-[10px] font-medium text-[#5c5c62]">APP</span>
            <span className="font-mono text-[11.5px] text-[#8b877f]">9:16 AM</span>
          </p>
          <p className="mt-1 text-[14.5px] leading-snug text-[#343438]">
            <span className="rounded bg-[#fff0e5] px-1 text-[#c24f00]">@Chirag</span> still has disk encryption off on his MacBook. Want me to remind him?
          </p>
          {answered ? (
            <p className="mt-3 text-[13px] font-medium text-[#059669]">Reminded Chirag. Logged as evidence.</p>
          ) : (
            <div className="mt-3 flex gap-2">
              <button type="button" onClick={() => setAnswered(true)} className="rounded-md bg-[#007a5a] px-3 py-1.5 text-[13px] font-semibold text-white">
                Yes, remind him
              </button>
              <button type="button" onClick={() => setAnswered(true)} className="rounded-md border border-[#ddd8d0] px-3 py-1.5 text-[13px] font-medium text-[#343438]">
                No need
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function PolicyCheck() {
  return (
    <div className={`${FLOAT} w-full max-w-[420px] p-5`}>
      <p className="font-mono text-[11px] tracking-[0.08em] text-[#5c5c62] uppercase">Data Protection Policy · §4.2</p>
      <p className="mt-3 text-[15.5px] leading-relaxed text-[#111113]">
        &ldquo;<span className="rounded bg-[#fff0e5] px-0.5">Customer data is stored only in India.</span>&rdquo;
      </p>
      <div className="mt-4 flex items-center gap-2.5 rounded-xl bg-[#fbe9e7] px-3 py-2.5 text-[13px] text-[#b42318]">
        <span className="h-2 w-2 shrink-0 rounded-full border-2 border-[#dc2626]" aria-hidden="true" />
        One database is in us-east-1. A fix is drafted for you.
      </div>
    </div>
  );
}

function AuditorView() {
  const items = [
    { code: "A.5.15", t: "Access control", ok: true },
    { code: "A.8.5", t: "Secure authentication", ok: true },
    { code: "A.8.13", t: "Information backup", ok: true },
  ];
  return (
    <div className={`${FLOAT} w-full max-w-[400px] p-5`}>
      <div className="flex items-center justify-between">
        <p className="text-[15px] font-semibold text-[#111113]">ISO 27001 · as of 30 Sep</p>
        <span className="rounded-full bg-[#e7f5ef] px-2.5 py-0.5 text-[12px] font-medium text-[#047857]">Chain verified</span>
      </div>
      <ul className="mt-4 space-y-2.5">
        {items.map((i) => (
          <li key={i.code} className="flex items-center gap-3 text-[14px]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#059669]" aria-hidden="true" />
            <span className="w-14 font-mono text-[12px] text-[#5c5c62]">{i.code}</span>
            <span className="text-[#111113]">{i.t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const FEATURES = [
  { title: "Agents that do the legwork", body: "Five agents read your tools, collect proof, find personal data, check your policies and draft fixes. You see the work happen.", art: <AgentNote /> },
  { title: "Connected in minutes", body: "Read-only roles for AWS, Azure, Google, Okta, GitHub and HR tools. No agents to install on servers, no write access.", art: <Connecting /> },
  { title: "Policies that check themselves", body: "Promises in your policies become live checks. If a system breaks one, you hear about it before an auditor does.", art: <PolicyCheck /> },
  { title: "Decide in Slack", body: "Approvals, reminders and questions arrive where your team already works. One click, and it is logged as evidence.", art: <SlackAsk /> },
  { title: "A trust page that closes deals", body: "Share certificates and reports with customers from a branded page. Gate the sensitive ones behind a request.", art: <TrustPage /> },
  { title: "Ready for the auditor", body: "Show the state on any past date, with a tamper-evident record of every change. No screenshots, no spreadsheets.", art: <AuditorView /> },
];

function Product() {
  return (
    <section id="product" className="scroll-mt-20 px-4 py-24 sm:px-6">
      <Title title="Compliance that runs in the background" sub="Software does the repetitive work. People you can talk to do the judgement calls." />
      <div className="mx-auto mt-14 grid max-w-6xl gap-x-6 gap-y-14 md:grid-cols-2">
        {FEATURES.map((f, i) => (
          <Rise key={f.title} delay={0.05 * (i % 2)}>
            <article>
              <div className="flex h-[300px] items-center justify-center rounded-[24px] bg-gradient-to-b from-[#f4f1eb] to-[#faf8f4] px-6">{f.art}</div>
              <h3 className="mt-6 text-[20px] font-semibold tracking-[-0.02em] text-[#111113]">{f.title}</h3>
              <p className="mt-2 max-w-[520px] text-[15px] leading-[1.65] text-[#5c5c62]">{f.body}</p>
            </article>
          </Rise>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* India band                                                           */
/* ------------------------------------------------------------------ */

const FACTS = [
  { n: "10", l: "frameworks, Indian law first" },
  { n: "870", l: "requirements mapped" },
  { n: "190", l: "shared controls under all of them" },
  { n: "1", l: "region for your data: Mumbai" },
];

function IndiaBand() {
  return (
    <section className="relative isolate overflow-hidden bg-[#111113] px-4 py-24 text-white sm:px-6">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "radial-gradient(40% 60% at 85% 20%, rgba(255,105,0,0.22), transparent 70%)" }}
        aria-hidden="true"
      />
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <Rise>
          <h2 className="text-[34px] leading-[1.08] font-bold tracking-[-0.035em] sm:text-[44px]">
            Built for India,
            <br />
            not translated for it.
          </h2>
          <p className="mt-5 max-w-md text-[16px] leading-[1.65] text-white/65">
            DPDP, CERT-In, RBI and SEBI are first-class, not add-ons. Six-hour incident reporting, 180-day log retention and data localisation are checked, not just listed.
          </p>
          <Link href="/dpdp-compliance" className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-[14.5px] font-semibold text-[#111113] transition hover:bg-white/90">
            Read the DPDP guide
            <span aria-hidden="true">→</span>
          </Link>
        </Rise>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[24px] bg-white/10">
          {FACTS.map((f, i) => (
            <Rise key={f.l} delay={0.06 * i} className="bg-[#111113]">
              <div className="p-7">
                <p className="font-mono text-[44px] leading-none tracking-[-0.04em]">{f.n}</p>
                <p className="mt-3 text-[14px] text-white/60">{f.l}</p>
              </div>
            </Rise>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Guides                                                               */
/* ------------------------------------------------------------------ */

const GUIDES = [
  { href: "/dpdp-compliance", tag: "DPDP Act", title: "DPDP Act compliance, explained", body: "Who it covers, what you must do, and the deadlines under the 2025 Rules." },
  { href: "/cert-in-compliance", tag: "CERT-In", title: "CERT-In Directions, explained", body: "Six-hour reporting, 180-day logs and clock sync, in plain terms." },
  { href: "/blog/dpdp-act-penalties", tag: "DPDP Act", title: "DPDP Act penalties", body: "Which failures carry fines up to ₹250 crore, and how the Board decides." },
  { href: "/blog/iso-27001-vs-soc-2", tag: "SOC 2 · ISO 27001", title: "SOC 2 vs ISO 27001 for Indian SaaS", body: "Which to do first, how the audits differ, and how to do both once." },
  { href: "/blog/rbi-it-governance-master-direction", tag: "RBI", title: "RBI IT governance checklist", body: "The Master Direction for banks and NBFCs, turned into a checklist." },
  { href: "/blog/sebi-cscrf-cybersecurity-framework", tag: "SEBI", title: "SEBI CSCRF, explained", body: "Categories, key requirements and a first checklist for regulated entities." },
];

function Guides() {
  return (
    <section id="guides" aria-labelledby="guides-title" className="scroll-mt-20 px-4 py-24 sm:px-6">
      <Rise className="mx-auto max-w-2xl text-center">
        <h2 id="guides-title" className="text-[34px] leading-[1.08] font-bold tracking-[-0.035em] text-[#111113] sm:text-[44px]">
          Guides for Indian teams
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-[16px] leading-[1.6] text-[#5c5c62] sm:text-[17px]">Plain-language answers to the questions we hear most.</p>
      </Rise>
      <ul className="mx-auto mt-12 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {GUIDES.map((g, i) => (
          <Rise key={g.href} delay={0.04 * (i % 3)}>
            <li>
              <Link href={g.href} className="group flex h-full flex-col rounded-[20px] border border-[#ece8e1] bg-white p-6 transition hover:border-[#cfc9bf] hover:shadow-[0_18px_40px_-24px_rgba(17,17,19,0.25)]">
                <span className="font-mono text-[11px] tracking-[0.08em] text-[#c24f00] uppercase">{g.tag}</span>
                <span className="mt-3 text-[18px] font-semibold tracking-[-0.02em] text-[#111113]">{g.title}</span>
                <span className="mt-2 text-[14.5px] leading-[1.6] text-[#5c5c62]">{g.body}</span>
                <span className="mt-5 text-[14px] font-medium text-[#111113]">
                  Read <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-0.5">→</span>
                </span>
              </Link>
            </li>
          </Rise>
        ))}
      </ul>
      <p className="mt-10 text-center">
        <Link href="/blog" className="text-[14.5px] font-medium text-[#111113] underline decoration-[#cfc9bf] underline-offset-4 hover:decoration-[#111113]">
          All guides and articles
        </Link>
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ and sign-up                                                      */
/* ------------------------------------------------------------------ */

function Questions() {
  return (
    <section id="faq" className="scroll-mt-20 px-4 py-24 sm:px-6">
      <Title title="Questions" />
      <Rise className="mx-auto mt-12 max-w-3xl">
        <div className="divide-y divide-[#ece8e1] border-y border-[#ece8e1]">
          {faqs.map((faq) => (
            <details key={faq.question} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[16.5px] font-medium tracking-[-0.01em] text-[#111113] [&::-webkit-details-marker]:hidden">
                {faq.question}
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#ece8e1] bg-white text-[#5c5c62] transition-transform group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="pb-6 text-[15px] leading-[1.7] text-[#5c5c62]">{faq.answer}</p>
            </details>
          ))}
        </div>
      </Rise>
    </section>
  );
}

function SignUp() {
  return (
    <section className="relative isolate overflow-hidden px-4 pt-16 pb-28 sm:px-6">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "radial-gradient(40% 45% at 50% 40%, rgba(255,105,0,0.10), transparent 70%)" }}
        aria-hidden="true"
      />
      <Rise className="mx-auto flex max-w-xl flex-col items-center text-center">
        <Image src="/brand/oho/Oho-front.webp" alt="Oho, the Compli character" width={240} height={240} className="h-28 w-28" />
        <p className="mt-3 text-[16px] text-[#5c5c62]">We are letting teams in a few at a time.</p>
      </Rise>
      <div className="mt-8">
        <EarlyAccessForm />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Footer                                                               */
/* ------------------------------------------------------------------ */

const FOOT = [
  { h: "Product", l: [{ t: "How it works", href: "#how" }, { t: "Product", href: "#product" }, { t: "Frameworks", href: "#frameworks" }] },
  { h: "Guides", l: [{ t: "DPDP Act", href: "/dpdp-compliance" }, { t: "CERT-In", href: "/cert-in-compliance" }, { t: "SOC 2 vs ISO 27001", href: "/blog/iso-27001-vs-soc-2" }, { t: "RBI checklist", href: "/blog/rbi-it-governance-master-direction" }, { t: "SEBI CSCRF", href: "/blog/sebi-cscrf-cybersecurity-framework" }, { t: "All articles", href: "/blog" }] },
  { h: "Company", l: [{ t: "Privacy", href: "/privacy" }, { t: "Terms", href: "/terms" }, { t: "hello@compli.in", href: "mailto:hello@compli.in" }] },
];

/** Simple monochrome marks for the social profiles. */
const SOCIAL_ICON: Record<string, React.ReactNode> = {
  LinkedIn: <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.2 0-2.9-1.8-2.9s-2 1.4-2 2.8V21h-4z" />,
  X: <path d="M17.7 3h3.1l-6.8 7.8L22 21h-6.3l-4.9-6.4L5.2 21H2.1l7.3-8.3L1.7 3h6.4l4.4 5.9zm-1.1 16.2h1.7L7.2 4.7H5.4z" />,
  GitHub: <path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 3 .8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z" />,
  YouTube: <path d="M23 12s0-3.4-.4-5a2.6 2.6 0 0 0-1.9-1.9C19 4.7 12 4.7 12 4.7s-7 0-8.7.4A2.6 2.6 0 0 0 1.4 7C1 8.6 1 12 1 12s0 3.4.4 5a2.6 2.6 0 0 0 1.9 1.9c1.7.4 8.7.4 8.7.4s7 0 8.7-.4a2.6 2.6 0 0 0 1.9-1.9c.4-1.6.4-5 .4-5zM9.8 15.3V8.7l5.7 3.3z" />,
  Instagram: <path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM12 2c-2.7 0-3.1 0-4.1.1C4.6 2.2 2.2 4.6 2.1 7.9 2 8.9 2 9.3 2 12s0 3.1.1 4.1c.1 3.3 2.5 5.7 5.8 5.8 1 .1 1.4.1 4.1.1s3.1 0 4.1-.1c3.3-.1 5.7-2.5 5.8-5.8.1-1 .1-1.4.1-4.1s0-3.1-.1-4.1c-.1-3.3-2.5-5.7-5.8-5.8C15.1 2 14.7 2 12 2zm0 1.8c2.7 0 3 0 4 .1 2.4.1 3.9 1.6 4 4 .1 1 .1 1.3.1 4s0 3-.1 4c-.1 2.4-1.6 3.9-4 4-1 .1-1.3.1-4 .1s-3 0-4-.1c-2.4-.1-3.9-1.6-4-4-.1-1-.1-1.3-.1-4s0-3 .1-4c.1-2.4 1.6-3.9 4-4 1-.1 1.3-.1 4-.1z" />,
};

function Foot() {
  return (
    <footer className="border-t border-[#ece8e1] px-4 py-14 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.5fr_repeat(3,1fr)]">
        <div>
          <Image src="/brand/compli-ink.svg" alt="compli.in" width={112} height={28} className="h-[24px] w-auto" />
          <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-[#5c5c62]">Security compliance, built in India. Hosted in Mumbai.</p>
          {socialLinks.length > 0 && (
            <ul className="mt-5 flex gap-2">
              {socialLinks.map((sl) => (
                <li key={sl.name}>
                  <a
                    href={sl.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Compli on ${sl.name}`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#ece8e1] bg-white text-[#343438] transition hover:border-[#111113] hover:text-[#111113]"
                  >
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                      {SOCIAL_ICON[sl.name]}
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        {FOOT.map((c) => (
          <div key={c.h}>
            <p className="text-[13px] font-semibold text-[#111113]">{c.h}</p>
            <ul className="mt-3 space-y-2">
              {c.l.map((l) => (
                <li key={l.t}>
                  <Link href={l.href} className="text-[14px] text-[#5c5c62] transition hover:text-[#111113]">
                    {l.t}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mx-auto mt-12 max-w-6xl text-[12.5px] text-[#8b877f]">© {new Date().getFullYear()} Compli. All rights reserved.</p>
    </footer>
  );
}

/**
 * The compli.in home page in a lighter treatment: a centred
 * outcome headline on a soft glow, a grid of framework seals, three steps,
 * product features shown as single floating fragments, a dark India band,
 * questions and the early-access form.
 *
 * @returns The page body
 */
export function HomePage() {
  return (
    <div className="min-h-screen bg-[#fcfbf8] text-[#111113]">
      <Nav />
      <main>
        <Hero />
        <Connectors />
        <HowItWorks />
        <Product />
        <IndiaBand />
        <Guides />
        <Questions />
        <SignUp />
      </main>
      <Foot />
    </div>
  );
}
