"use client";

import { ReactNode, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { EASE, Heading, LogoMark, StatusPill, Window } from "./ui";

interface Step {
  time: string;
  short: string;
  actor: string;
  title: string;
  body: string;
  window: string;
}

export const steps: Step[] = [
  { time: "02:10", short: "Detected", actor: "Scanner", title: "A new database appears overnight.", body: "A read-only scan finds a replica that no ticket mentions.", window: "Assets" },
  { time: "02:11", short: "Classified", actor: "Discovery", title: "It holds customer records.", body: "The replica copies customer data, so an agent proposes treating it as personal data.", window: "Assets / analytics-replica" },
  { time: "02:11", short: "Traced", actor: "Graph", title: "The policy and the database disagree.", body: "Your policy says India only, but the replica sits in us-east-1.", window: "Issues / Personal data outside India" },
  { time: "02:12", short: "Drafted", actor: "Remediation", title: "A fix is drafted before morning.", body: "It is a four-step plan, and names are masked before any AI model sees them.", window: "Proposal" },
  { time: "09:04", short: "Approved", actor: "Priya · DPO", title: "Priya approves it in Slack.", body: "Priya reads the plan and approves it, and her decision is logged.", window: "Slack · #compliance" },
  { time: "Next scan", short: "Closed", actor: "Rule engine", title: "The next scan confirms the fix.", body: "The replica is now in ap-south-1. The issue closes and the scores update.", window: "Home" },
  { time: "3 mo later", short: "Audited", actor: "Auditor", title: "Three months later, an auditor asks.", body: "They want to know what was true on 14 March, and the answer comes back with its evidence attached.", window: "As of 14 March" },
];

const AUTO_INTERVAL_MS = 3200;
const cell = "border-b border-[#ece7e0] px-3 py-2.5 sm:px-4";
const small = "text-[11px] text-[#5c5c62]";

function Fact({ name, value, source, bad }: { name: string; value: string; source: string; bad?: boolean }) {
  return (
    <div className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 border-b border-[#ece7e0] py-2.5 last:border-0">
      <span className="font-mono text-[12px] text-[#343438]">{name}</span>
      <span className={`font-mono text-[12px] font-medium ${bad ? "text-red-700" : "text-[#111113]"}`}>{value}</span>
      <span className={`col-span-2 ${small}`}>{source}</span>
    </div>
  );
}

function Proposal({ agent, children }: { agent: string; children: ReactNode }) {
  return (
    <div className="rounded-xl border border-[#e5dfd7] bg-[#faf8f5] p-4">
      <p className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#5c5c62]">
        {agent} agent proposes
      </p>
      {children}
    </div>
  );
}

function CountTo({ from, to }: { from: number; to: number }) {
  const reduced = useReducedMotion();
  const [value, setValue] = useState(reduced ? to : from);
  useEffect(() => {
    if (reduced) return;
    let n = from;
    const id = setInterval(() => {
      n += 1;
      setValue(n);
      if (n >= to) clearInterval(id);
    }, 110);
    return () => clearInterval(id);
  }, [from, to, reduced]);
  return <>{value}</>;
}

function SlackStage() {
  const reduced = useReducedMotion();
  const [approved, setApproved] = useState(Boolean(reduced));
  useEffect(() => {
    if (reduced) return;
    const id = setTimeout(() => setApproved(true), 1200);
    return () => clearTimeout(id);
  }, [reduced]);
  return (
    <div className="p-5">
      <div className="flex gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#e5dfd7] bg-[#faf6ef]">
          <LogoMark className="h-5 w-5" tone="light" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[13px]">
            <span className="font-semibold text-[#111113]">Compli</span>
            <span className="ml-1.5 rounded bg-[#f4f0ea] px-1 py-px text-[10px] text-[#5c5c62]">APP</span>
            <span className={`ml-2 ${small}`}>9:02 AM</span>
          </p>
          <div className="mt-2 border-l-2 border-amber-400 pl-3">
            <p className="text-[13.5px] font-medium text-[#111113]">Move analytics-replica to ap-south-1</p>
            <p className="mt-1 text-[13px] leading-relaxed text-[#343438]">
              Personal data in <code className="rounded bg-[#f4f0ea] px-1 font-mono text-[12px] text-[#111113]">us-east-1</code> contradicts Policy §3.2.
            </p>
            <p className={`mt-2 ${small}`}>DPDP · ISO 27001 · SOC 2 · 4 steps</p>
            <div className="mt-3 h-8">
              <AnimatePresence mode="wait" initial={false}>
                {approved ? (
                  <motion.p key="done" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: EASE }} className="flex items-center gap-2 pt-1.5 font-mono text-[12px] text-emerald-700">
                    ✓ Approved by Priya Nair at 9:04 AM
                  </motion.p>
                ) : (
                  <motion.div key="buttons" exit={{ opacity: 0 }} className="flex gap-2">
                    <span className="rounded-md bg-emerald-600 px-3 py-1.5 text-[12px] font-medium text-white">Approve</span>
                    <span className="rounded-md border border-[#ded7cd] bg-white px-3 py-1.5 text-[12px] text-[#343438]">Reject</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
      {approved && (
        <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.4 }} className="mt-6 rounded-xl border border-[#ece7e0] bg-[#faf8f5] p-4">
          <p className={`mb-1.5 font-mono uppercase tracking-[0.1em] ${small}`}>Audit log</p>
          <p className="font-mono text-[12px] leading-relaxed text-[#44403c]">
            #48211 · approval.granted · Priya Nair · via Slack
            <br />
            <span className="text-[#5c5c62]">chained to #48210 · sha256 9f2c…41ab</span>
          </p>
        </motion.div>
      )}
    </div>
  );
}

/** Light, calm editorial product screen for step `index`. */
export function Stage({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <div className="text-[12.5px] sm:text-[13px]">
          <div className={`grid grid-cols-[1.5fr_0.55fr_1fr] sm:grid-cols-[1.6fr_0.8fr_1fr_0.9fr] ${cell} font-mono ${small} uppercase tracking-[0.08em]`}>
            <span>Asset</span><span>Kind</span><span>Region</span><span className="hidden sm:block">First seen</span>
          </div>
          {[
            ["customers-primary", "RDS", "ap-south-1", "14 mo ago"],
            ["customer-exports", "S3", "ap-south-1", "9 mo ago"],
            ["payments-ledger", "RDS", "ap-south-1", "14 mo ago"],
            ["kyc-documents", "S3", "ap-south-1", "11 mo ago"],
          ].map((r) => (
            <div key={r[0]} className={`grid grid-cols-[1.5fr_0.55fr_1fr] sm:grid-cols-[1.6fr_0.8fr_1fr_0.9fr] ${cell} text-[#343438]`}>
              <span className="truncate font-mono text-[11.5px] sm:text-[12.5px]">{r[0]}</span>
              <span>{r[1]}</span>
              <span className="font-mono text-[11.5px] sm:text-[12.5px]">{r[2]}</span>
              <span className="hidden text-[#5c5c62] sm:block">{r[3]}</span>
            </div>
          ))}
          <motion.div
            initial={{ opacity: 0, backgroundColor: "rgba(255,105,0,0.14)" }}
            animate={{ opacity: 1, backgroundColor: "rgba(255,105,0,0.06)" }}
            transition={{ duration: 1, ease: EASE, delay: 0.15 }}
            className={`grid grid-cols-[1.5fr_0.55fr_1fr] sm:grid-cols-[1.6fr_0.8fr_1fr_0.9fr] ${cell} font-medium text-[#111113]`}
          >
            <span className="flex items-center gap-1.5 truncate font-mono text-[11.5px] sm:text-[12.5px]">
              analytics-replica
              <span className="hidden rounded-full bg-[#ff6900] px-1.5 font-mono text-[9px] font-semibold uppercase text-[#111113] sm:inline">new</span>
            </span>
            <span>RDS</span>
            <span className="font-mono text-[11.5px] text-red-700 sm:text-[12.5px]">us-east-1</span>
            <span className="hidden sm:block">Just now</span>
          </motion.div>
          <p className={`px-4 py-3 font-mono ${small}`}>358 assets · AWS read-only scan · 02:10</p>
        </div>
      );
    case 1:
      return (
        <div className="p-5">
          <p className="mb-1 font-mono text-[13px] font-medium text-[#111113]">analytics-replica</p>
          <p className={`mb-3 ${small}`}>RDS instance · owner not set</p>
          <Fact name="region" value="us-east-1" source="AWS scan · 02:10" bad />
          <Fact name="replica_of" value="customers-primary" source="AWS scan · 02:10" />
          <Fact name="encrypted_at_rest" value="true" source="AWS scan · 02:10" />
          <div className="mt-4">
            <Proposal agent="Discovery">
              <p className="text-[13.5px] text-[#111113]">Set <span className="font-mono text-[12.5px]">holds_personal_data = true</span></p>
              <p className="mt-1 text-[12px] text-[#343438]">Replicates customers-primary (personal data).</p>
              <div className="mt-3"><StatusPill status="pending" /></div>
            </Proposal>
          </div>
        </div>
      );
    case 2: {
      const chain: { kind: string; name: string; note: string; bad?: boolean }[] = [
        { kind: "Requirement", name: "DPDP §8(5) · Reasonable safeguards", note: "also ISO A.5.34 & SOC 2 CC6.1" },
        { kind: "Control", name: "Personal data in approved regions", note: "shared by 3 frameworks" },
        { kind: "Asset", name: "analytics-replica", note: "RDS · personal data", bad: true },
      ];
      return (
        <div className="p-4 sm:p-5">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-[13.5px] font-medium text-[#111113]">Policy vs. reality</p>
            <StatusPill status="fail" />
          </div>
          <div className="mb-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className="rounded-xl border border-[#c5d3de] bg-[#dce7ef]/70 p-3">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#111113]">Policy §3.2 · Approved</p>
              <p className="mt-1.5 text-[12.5px] leading-snug text-[#111113]">“Personal data is stored only within India.”</p>
            </div>
            <div className="rounded-xl border border-red-200 bg-red-50/70 p-3">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-red-700">System · AWS Scan 02:10</p>
              <p className="mt-1.5 font-mono text-[12.5px] leading-snug text-red-800">analytics-replica<br />region = us-east-1</p>
            </div>
          </div>
          <ol className="rounded-xl border border-[#ece7e0] bg-[#faf8f5] p-3.5">
            {chain.map((c, i) => (
              <motion.li key={c.kind} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35, ease: EASE, delay: 0.08 + i * 0.1 }} className="relative flex gap-3 pb-2.5 last:pb-0">
                {i < chain.length - 1 && <span className="absolute left-[5px] top-4 h-full w-px bg-[#ded7cd]" aria-hidden="true" />}
                <span className="relative mt-1.5 h-[11px] w-[11px] shrink-0 rounded-full border-2 bg-white" style={{ borderColor: c.bad ? "#dc2626" : "#111113" }} aria-hidden="true" />
                <div className="min-w-0">
                  <p className={`text-[12.5px] ${c.bad ? "text-red-700 font-medium" : "text-[#111113]"}`}>
                    <span className="mr-1.5 font-mono text-[10px] uppercase text-[#5c5c62]">{c.kind}</span>
                    {c.name}
                  </p>
                  <p className={small}>{c.note}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      );
    }
    case 3:
      return (
        <div className="p-5">
          <Proposal agent="Remediation">
            <p className="text-[14px] font-medium text-[#111113]">Move analytics-replica to ap-south-1</p>
            <ol className="mt-3 space-y-2.5">
              {[
                ["Create replica in ap-south-1", "Zero dashboard downtime."],
                ["Switch dashboard connection", "Single config change."],
                ["Delete us-east-1 replica & snapshots", "Removes off-region copies."],
                ["Restrict replica regions", "Prevents repeat drift."],
              ].map(([step, why], i) => (
                <motion.li key={step} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, ease: EASE, delay: 0.1 + i * 0.1 }} className="flex gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#ded7cd] bg-white font-mono text-[10px] text-[#343438]">{i + 1}</span>
                  <div>
                    <p className="text-[13px] font-medium text-[#111113]">{step}</p>
                    <p className={small}>{why}</p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </Proposal>
          <p className={`mt-4 flex flex-wrap items-center gap-1.5 ${small}`}>
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0" aria-hidden="true"><path d="M4.5 7V5a3.5 3.5 0 0 1 7 0v2M3.5 7h9v6.5h-9z" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg>
            <span>Masked as</span>
            <span className="whitespace-nowrap rounded bg-[#f4f0ea] px-1.5 py-0.5 font-mono text-[10.5px] text-[#44403c]">db-7 in account-2</span>
            <span>by default before reaching the model.</span>
          </p>
        </div>
      );
    case 4:
      return <SlackStage />;
    case 5:
      return (
        <div className="p-4 sm:p-5">
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {[["DPDP Act", 61, 68], ["ISO 27001", 52, 57], ["SOC 2", 49, 52]].map(([name, from, to]) => (
              <div key={name} className="rounded-xl border border-[#ece7e0] bg-[#fcfbfa] p-2.5 sm:p-3.5">
                <p className="truncate text-[11px] text-[#343438] sm:text-[12px]">{name}</p>
                <p className="mt-1 font-mono text-xl font-medium tabular-nums text-[#111113] sm:text-2xl"><CountTo from={from as number} to={to as number} />%</p>
                <p className="font-mono text-[10px] text-emerald-700 sm:text-[11px]">↑ {(to as number) - (from as number)} pts</p>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-xl border border-[#ece7e0] bg-white">
            {[
              ["good", "Issue closed automatically", "Rule engine verified fix."],
              ["good", "region = ap-south-1", "AWS scan · 16 March 02:10"],
              ["neutral", "us-east-1 replica removed", "AWS scan · 16 March 02:10"],
            ].map(([tone, text, sub], i) => (
              <motion.div key={text} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: EASE, delay: 0.2 + i * 0.12 }} className="flex gap-2.5 border-b border-[#ece7e0] px-4 py-3 last:border-0">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: tone === "good" ? "#059669" : "#a8a29e" }} aria-hidden="true" />
                <div>
                  <p className="text-[13px] font-medium text-[#111113]">{text}</p>
                  <p className={small}>{sub}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      );
    default:
      return (
        <div className="p-5">
          <div className="mb-4 flex items-center justify-between rounded-xl border border-[#ece7e0] bg-[#faf8f5] px-4 py-2.5">
            <span className={small}>Position as of</span>
            <span className="font-mono text-[13px] font-medium text-[#111113]">14 March, 23:59</span>
          </div>
          <div className="mb-3 flex items-center justify-between">
            <p className="text-[13.5px] font-medium text-[#111113]">DPDP Act §8(5)</p>
            <StatusPill status="fail" />
          </div>
          <Fact name="analytics-replica · region" value="us-east-1" source="AWS scan · 14 March 02:10" bad />
          <Fact name="issue" value="open since 11 March" source="Rule engine" />
          <Fact name="remediation" value="approved, in progress" source="Priya Nair · audit log #48211" />
          <Fact name="resolved" value="16 March" source="AWS scan · 16 March 02:10" />
        </div>
      );
  }
}

/** Calm light auto-playing interactive theater on warm cream background. */
export function Scenario() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(!reduced);

  useEffect(() => {
    if (!playing || reduced) return;
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % steps.length);
    }, AUTO_INTERVAL_MS);
    return () => clearInterval(id);
  }, [playing, reduced]);

  const current = steps[active];

  return (
    <section id="story" className="relative border-b border-[#e5dfd7] bg-[#faf6ef] px-4 py-18 text-[#111113] sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <Heading index="01" label="One finding" title={<>A Tuesday night at <em>Acme Fintech.</em></>} />
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="mb-8 inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#ded7cd] bg-white px-3.5 py-1.5 font-mono text-[11px] text-[#44403c] transition hover:bg-[#faf8f5] sm:mb-12 sm:self-auto"
          >
            <span className={`h-2 w-2 rounded-full ${playing ? "bg-emerald-500 animate-pulse" : "bg-[#c8c0b4]"}`} aria-hidden="true" />
            {playing ? "Auto-playing · Pause" : "Paused · Play"}
          </button>
        </div>

        <div className="mb-8 flex gap-1 overflow-x-auto rounded-xl border border-[#e5dfd7] bg-white p-1.5" role="tablist" aria-label="Overnight walkthrough steps">
          {steps.map((s, i) => {
            const isCurrent = i === active;
            return (
              <button
                key={s.title}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                onClick={() => {
                  setActive(i);
                  setPlaying(false);
                }}
                className={`relative flex shrink-0 flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2 text-[12.5px] font-medium transition-colors whitespace-nowrap ${
                  isCurrent ? "text-white" : "text-[#343438] hover:text-[#111113]"
                }`}
              >
                {isCurrent && (
                  <motion.span
                    layoutId="story-active-tab"
                    transition={{ duration: 0.2, ease: EASE }}
                    className="absolute inset-0 rounded-lg bg-[#111113]"
                    aria-hidden="true"
                  />
                )}
                <span className={`relative z-10 font-mono text-[10.5px] ${isCurrent ? "text-[#c5d3de]" : "text-[#a8a29e]"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="relative z-10">{s.short}</span>
              </button>
            );
          })}
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-12">
          <div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: EASE }}
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#343438]">
                  {current.time} · {current.actor}
                </p>
                <h3 className="display mt-3 text-3xl text-[#111113] sm:text-4xl">{current.title}</h3>
                <p className="mt-4 max-w-md text-[16px] leading-relaxed text-[#343438]">{current.body}</p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-7 h-1 w-full max-w-xs overflow-hidden rounded-full bg-[#e5dfd7]">
              <motion.div
                key={`${active}-${playing}`}
                className="h-full rounded-full bg-[#111113]"
                initial={{ width: "0%" }}
                animate={{ width: playing && !reduced ? "100%" : `${((active + 1) / steps.length) * 100}%` }}
                transition={playing && !reduced ? { duration: AUTO_INTERVAL_MS / 1000, ease: "linear" } : { duration: 0.35 }}
              />
            </div>
            <p className="mt-3 font-mono text-[11px] text-[#5c5c62]">
              Illustrative scenario · Step {active + 1} of {steps.length}
            </p>
          </div>

          <Window
            tone="light"
            title={current.window}
            right={
              <span className="font-mono text-[11px] text-[#343438]">
                {String(active + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")} · {current.time}
              </span>
            }
          >
            <div className="min-h-[340px] bg-white">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active}
                  initial={reduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: EASE }}
                >
                  <Stage index={active} />
                </motion.div>
              </AnimatePresence>
            </div>
          </Window>
        </div>
      </div>
    </section>
  );
}
