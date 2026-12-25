"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { EASE, Window } from "./ui";

const NAV = ["Home", "Frameworks", "Controls", "Rules", "Assets", "Issues", "Evidence", "Policies"];

const FRAMEWORKS: { name: string; before: [number, number]; after: [number, number]; note: string }[] = [
  { name: "DPDP Act", before: [61, 16], after: [68, 9], note: "41% auto · 27% evidence" },
  { name: "CERT-In", before: [74, 6], after: [74, 6], note: "38% auto · 36% attested" },
  { name: "ISO 27001", before: [52, 17], after: [57, 12], note: "35% auto · 22% evidence" },
  { name: "SOC 2", before: [49, 14], after: [52, 11], note: "33% auto · 19% evidence" },
];

type Tone = "good" | "bad" | "neutral";
interface FeedLine {
  tone: Tone;
  text: string;
  who: string;
}

const EARLIER: FeedLine[] = [
  { tone: "good", text: "MFA enforced for 42 of 42 users", who: "Rule engine" },
  { tone: "neutral", text: "Q3 access review expires in 9 days", who: "Evidence agent" },
  { tone: "good", text: "Arjun attested the IR plan", who: "Arjun Mehta" },
];

const PHASES: { clock: string; line: FeedLine }[] = [
  { clock: "02:10", line: { tone: "neutral", text: "Nightly scan: 412 assets, 3 facts changed", who: "Scanner agent" } },
  { clock: "02:11", line: { tone: "bad", text: "analytics-replica outside India", who: "Rule engine" } },
  { clock: "02:12", line: { tone: "neutral", text: "Fix drafted: move replica to ap-south-1", who: "Remediation agent" } },
  { clock: "09:04", line: { tone: "good", text: "Priya approved the fix from Slack", who: "Priya Nair" } },
  { clock: "Next scan", line: { tone: "good", text: "DPDP §8(5) moved to satisfied", who: "Rule engine" } },
  { clock: "Next scan", line: { tone: "good", text: "Issue closed automatically", who: "Rule engine" } },
];

const FIXED = 4;
const DOT: Record<Tone, string> = { good: "#059669", bad: "#dc2626", neutral: "#a8a29e" };

/** Calm, light-surface HomeScreen preview matching the warm editorial paper aesthetic. */
export function HomeScreen({ intervalMs = 2600 }: { intervalMs?: number }) {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState(reduced ? PHASES.length - 1 : 0);

  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setPhase((p) => (p + 1) % PHASES.length), intervalMs);
    return () => clearInterval(id);
  }, [reduced, intervalMs]);

  const fixed = phase >= FIXED;
  const feed = [...PHASES.slice(0, phase + 1).map((p) => p.line).reverse(), ...EARLIER].slice(0, 4);

  const decisions = [
    ...(phase === 2 || phase === 3 ? [{ agent: "Remediation", title: "Move analytics-replica to ap-south-1", meta: "high", approved: phase === 3 }] : []),
    ...(phase >= 1 && phase < FIXED ? [{ agent: "Discovery", title: "Classify analytics-replica as personal data", meta: "medium", approved: phase === 3 }] : []),
    { agent: "Evidence", title: "Ask Arjun for the Q3 access review", meta: "low", approved: false },
  ];

  return (
    <Window
      tone="light"
      title="app.compli.in · illustrative preview"
      right={
        <span className="flex items-center gap-2 font-mono text-[11px] text-[#343438]">
          <span className="breathe h-1.5 w-1.5 rounded-full bg-emerald-500" />
          {PHASES[phase].clock}
        </span>
      }
    >
      <div className="flex text-left">
        <aside className="hidden w-44 shrink-0 border-r border-[#ece7e0] bg-[#faf8f5] p-3 md:block" aria-hidden="true">
          <div className="mb-4 flex items-center gap-2 px-2 py-1.5 text-[13px] font-medium text-[#111113]">
            <span className="flex h-5 w-5 items-center justify-center rounded bg-[#e9e3db] font-mono text-[10px] text-[#343438]">A</span>
            Acme Fintech
          </div>
          {NAV.map((item, i) => (
            <div
              key={item}
              className={`rounded-md px-2.5 py-1.5 text-[12.5px] ${
                i === 0 ? "bg-white font-medium text-[#111113] shadow-[0_1px_2px_rgba(18,17,15,0.06)]" : "text-[#5c5c62]"
              }`}
            >
              {item}
            </div>
          ))}
        </aside>

        <div className="min-w-0 flex-1 bg-white p-4 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-[15px] font-semibold text-[#111113]">Home</h3>
              <p className="text-[12px] text-[#5c5c62]">Where you stand, what needs approval, and what changed.</p>
            </div>
            <span className="rounded-full border border-[#e5dfd7] bg-[#faf6ef] px-2.5 py-1 font-mono text-[10px] text-[#343438]">
              Example scenario
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {FRAMEWORKS.map((f) => {
              const [satisfied, failing] = fixed ? f.after : f.before;
              const moved = fixed && f.after[0] !== f.before[0];
              return (
                <div key={f.name} className="rounded-xl border border-[#ece7e0] bg-[#fcfbfa] p-3.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[12.5px] font-medium text-[#343438]">{f.name}</span>
                    <span className="flex items-baseline gap-1">
                      {moved && (
                        <motion.span initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: EASE }} className="font-mono text-[10px] text-emerald-600">
                          ↑{f.after[0] - f.before[0]}
                        </motion.span>
                      )}
                      <span className="font-mono text-lg font-medium tabular-nums text-[#111113]">{satisfied}%</span>
                    </span>
                  </div>
                  <div className="mt-3 flex h-1.5 gap-px overflow-hidden rounded-full bg-[#e9e3db]" role="img" aria-label={`${satisfied}% satisfied, ${failing}% failing, ${100 - satisfied - failing}% not yet decided`}>
                    <span className="transition-[width] duration-1000 ease-out" style={{ width: `${satisfied}%`, background: "#059669" }} />
                    <span className="transition-[width] duration-1000 ease-out" style={{ width: `${failing}%`, background: "#dc2626" }} />
                  </div>
                  <p className="mt-2.5 truncate text-[11px] text-[#5c5c62]">{f.note}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-5">
            <div className="rounded-xl border border-[#ece7e0] bg-[#fcfbfa] lg:col-span-3">
              <div className="border-b border-[#ece7e0] px-4 py-2.5 text-[12.5px] font-medium text-[#111113]">Waiting for a decision</div>
              <ul className="h-[212px] overflow-hidden">
                <AnimatePresence initial={false}>
                  {decisions.map((d) => (
                    <motion.li
                      key={d.title}
                      layout
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 12 }}
                      transition={{ duration: 0.45, ease: EASE }}
                      className="flex items-center justify-between gap-3 border-b border-[#ece7e0] bg-white px-4 py-3 last:border-0"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-medium text-[#111113]">{d.title}</p>
                        <p className="mt-0.5 text-[11px] text-[#5c5c62]">
                          {d.agent} agent · {d.meta}
                        </p>
                      </div>
                      {d.approved ? (
                        <span className="shrink-0 font-mono text-[11px] text-emerald-700">✓ Approved by Priya</span>
                      ) : (
                        <div className="hidden shrink-0 gap-1.5 sm:flex" aria-hidden="true">
                          <span className="rounded-md bg-[#111113] px-2.5 py-1 text-[11px] font-medium text-white">Approve</span>
                          <span className="rounded-md border border-[#ded7cd] bg-white px-2.5 py-1 text-[11px] text-[#343438]">Reject</span>
                        </div>
                      )}
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            </div>

            <div className="rounded-xl border border-[#ece7e0] bg-[#fcfbfa] lg:col-span-2">
              <div className="border-b border-[#ece7e0] px-4 py-2.5 text-[12.5px] font-medium text-[#111113]">What has changed</div>
              <ol className="relative h-[212px] overflow-hidden px-4 py-1.5" aria-label="Recent changes">
                <AnimatePresence initial={false}>
                  {feed.map((item) => (
                    <motion.li
                      key={item.text}
                      layout
                      initial={{ opacity: 0, y: -12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.45, ease: EASE }}
                      className="flex gap-2.5 py-2"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: DOT[item.tone] }} aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="truncate text-[12.5px] leading-snug text-[#44403c]">{item.text}</p>
                        <p className="text-[11px] text-[#5c5c62]">{item.who}</p>
                      </div>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </Window>
  );
}
