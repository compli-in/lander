"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { AgentMark, EASE, Window } from "./ui";

const NAV = ["Home", "Frameworks", "Controls", "Rules", "Assets", "Issues", "Evidence", "Policies"];

/** Each framework before and after the fix lands: [satisfied, failing] as percentages. */
const FRAMEWORKS: { name: string; before: [number, number]; after: [number, number]; note: string }[] = [
  { name: "DPDP Act", before: [61, 16], after: [68, 9], note: "41% by automation · 27% by evidence" },
  { name: "CERT-In", before: [74, 6], after: [74, 6], note: "38% by automation · 36% attested" },
  { name: "ISO 27001", before: [52, 17], after: [57, 12], note: "35% by automation · 22% by evidence" },
  { name: "SOC 2", before: [49, 14], after: [52, 11], note: "33% by automation · 19% by evidence" },
];

type Tone = "good" | "bad" | "neutral";
interface FeedLine {
  tone: Tone;
  text: string;
  who: string;
}

/** What was already in the feed before the night began. */
const EARLIER: FeedLine[] = [
  { tone: "good", text: "MFA enforced for 42 of 42 users", who: "Rule engine" },
  { tone: "neutral", text: "Q3 access review expires in 9 days", who: "Evidence agent" },
  { tone: "good", text: "Arjun attested the incident response plan", who: "Arjun Mehta" },
];

/** The same night the story below tells, one beat per phase. */
const PHASES: { clock: string; line: FeedLine }[] = [
  { clock: "02:10", line: { tone: "neutral", text: "Nightly scan finished: 412 assets, 3 facts changed", who: "Scanner agent" } },
  { clock: "02:11", line: { tone: "bad", text: "analytics-replica holds personal data outside India", who: "Rule engine" } },
  { clock: "02:12", line: { tone: "neutral", text: "Fix drafted: move analytics-replica to ap-south-1", who: "Remediation agent" } },
  { clock: "09:04", line: { tone: "good", text: "Priya approved the fix from Slack", who: "Priya Nair" } },
  { clock: "Next scan", line: { tone: "good", text: "DPDP §8(5) moved from failing to satisfied", who: "Rule engine" } },
  { clock: "Next scan", line: { tone: "good", text: "Issue closed by itself: personal data outside India", who: "Rule engine" } },
];

const FIXED = 4; // The phase at which the fix has landed and the scores move.
const DOT: Record<Tone, string> = { good: "var(--pass)", bad: "var(--high)", neutral: "var(--text-muted)" };

/**
 * The product's home screen, redrawn for the site: where the company stands
 * on each framework, what is waiting for a decision, and what has changed.
 * It plays the night described in the story below, on a loop.
 */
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
      title="app.compli.in"
      right={
        <span className="flex items-center gap-2 font-mono">
          <span className="breathe h-1.5 w-1.5 rounded-full bg-[color:var(--pass)]" />
          {PHASES[phase].clock}
        </span>
      }
    >
      <div className="flex text-left">
        <aside className="hidden w-44 shrink-0 border-r border-[color:var(--hair)] p-3 md:block" aria-hidden="true">
          <div className="mb-4 flex items-center gap-2 px-2 py-1.5 text-sm font-medium text-[color:var(--text)]">
            <span className="flex h-5 w-5 items-center justify-center rounded bg-white/10 text-[10px]">A</span>
            Acme Fintech
          </div>
          {NAV.map((item, i) => (
            <div key={item} className={`rounded-md px-2 py-1.5 text-[13px] ${i === 0 ? "bg-white/[0.06] text-[color:var(--text)]" : "text-[color:var(--text-muted)]"}`}>
              {item}
            </div>
          ))}
        </aside>

        <div className="min-w-0 flex-1 p-4 sm:p-6">
          <div className="mb-5 flex items-baseline justify-between">
            <h3 className="text-base font-semibold text-[color:var(--text)]">Home</h3>
            <span className="hidden text-xs text-[color:var(--text-muted)] sm:inline">Where you stand, what needs a decision, what has changed</span>
          </div>

          <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
            {FRAMEWORKS.map((f) => {
              const [satisfied, failing] = fixed ? f.after : f.before;
              const moved = fixed && f.after[0] !== f.before[0];
              return (
                <div key={f.name} className="rounded-lg border border-[color:var(--hair)] bg-[color:var(--surface-2)] p-3.5">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[13px] font-medium text-[color:var(--text)]">{f.name}</span>
                    <span className="flex items-baseline gap-1.5">
                      {moved && (
                        <motion.span initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }} className="text-[11px] text-[color:var(--pass)]">
                          ↑{f.after[0] - f.before[0]}
                        </motion.span>
                      )}
                      <span className="text-xl font-semibold tabular-nums text-[color:var(--text)]">{satisfied}%</span>
                    </span>
                  </div>
                  <div className="mt-3 flex h-1.5 gap-px overflow-hidden rounded-full" role="img" aria-label={`${satisfied}% satisfied, ${failing}% failing, ${100 - satisfied - failing}% not yet decided`}>
                    <span className="transition-[width] duration-1000 ease-out" style={{ width: `${satisfied}%`, background: "var(--pass)" }} />
                    <span className="transition-[width] duration-1000 ease-out" style={{ width: `${failing}%`, background: "var(--high)" }} />
                    <span className="flex-1" style={{ background: "rgba(255,255,255,0.14)" }} />
                  </div>
                  <p className="mt-2.5 truncate text-[11px] text-[color:var(--text-muted)]">{f.note}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-5">
            <div className="rounded-lg border border-[color:var(--hair)] lg:col-span-3">
              <div className="border-b border-[color:var(--hair)] px-4 py-2.5 text-[13px] font-medium text-[color:var(--text)]">Waiting for a decision</div>
              <ul className="h-[186px] overflow-hidden">
                <AnimatePresence initial={false}>
                  {decisions.map((d) => (
                    <motion.li
                      key={d.title}
                      layout
                      initial={{ opacity: 0, y: -12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 16 }}
                      transition={{ duration: 0.55, ease: EASE }}
                      className="flex items-center justify-between gap-3 border-b border-[color:var(--hair)] px-4 py-3"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-[13px] text-[color:var(--text)]">{d.title}</p>
                        <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[color:var(--text-muted)]">
                          <AgentMark className="text-[color:var(--text-dim)]" />
                          {d.agent} agent · {d.meta}
                        </p>
                      </div>
                      {d.approved ? (
                        <span className="shrink-0 text-[11px] text-[color:var(--pass)]">✓ Approved by Priya</span>
                      ) : (
                        <div className="hidden shrink-0 gap-1.5 sm:flex" aria-hidden="true">
                          <span className="rounded-md bg-[color:var(--text)] px-2.5 py-1 text-[11px] font-medium text-[color:var(--bg)]">Approve</span>
                          <span className="rounded-md border border-[color:var(--hair-strong)] px-2.5 py-1 text-[11px] text-[color:var(--text-dim)]">Reject</span>
                        </div>
                      )}
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            </div>

            <div className="rounded-lg border border-[color:var(--hair)] lg:col-span-2">
              <div className="border-b border-[color:var(--hair)] px-4 py-2.5 text-[13px] font-medium text-[color:var(--text)]">What has changed</div>
              <ol className="relative h-[186px] overflow-hidden px-4 py-1" aria-label="Recent changes">
                <AnimatePresence initial={false}>
                  {feed.map((item) => (
                    <motion.li
                      key={item.text}
                      layout
                      initial={{ opacity: 0, y: -14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.6, ease: EASE }}
                      className="flex gap-2.5 py-2"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: DOT[item.tone] }} aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="truncate text-[12.5px] leading-snug text-[color:var(--text-dim)]">{item.text}</p>
                        <p className="text-[11px] text-[color:var(--text-muted)]">{item.who}</p>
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
