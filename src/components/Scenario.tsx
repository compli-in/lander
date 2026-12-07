"use client";

import { ReactNode, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { AgentMark, EASE, Heading, StatusPill, Window } from "./ui";

interface Step {
  time: string;
  actor: string;
  title: string;
  body: string;
  window: string;
}

export const steps: Step[] = [
  {
    time: "02:10",
    actor: "Scanner agent",
    title: "A new database appears overnight.",
    body: "Someone on the data team created a read replica for a dashboard. Nobody filed a ticket. The nightly read-only scan finds it and adds it to the inventory, recording where each fact came from.",
    window: "Assets",
  },
  {
    time: "02:11",
    actor: "Discovery agent",
    title: "It looks like personal data.",
    body: "The discovery agent compares the new store with what the graph already knows. It is a replica of the database that holds customer records, so it proposes a classification and shows its reasoning.",
    window: "Assets / analytics-replica",
  },
  {
    time: "02:11",
    actor: "Knowledge graph",
    title: "The graph knows what that means.",
    body: "Your Data Protection Policy says personal data stays in India. That sentence was approved as a check months ago. The replica is in Virginia. Compli puts the sentence and the system side by side, and traces the failure up to every framework it touches.",
    window: "Issues / Personal data outside India",
  },
  {
    time: "02:12",
    actor: "Remediation agent",
    title: "A fix is drafted before anyone wakes up.",
    body: "The remediation agent writes the steps and the reason for each. Account ids and resource names are masked before any model sees them.",
    window: "Proposal",
  },
  {
    time: "09:04",
    actor: "Priya Nair, DPO",
    title: "A person decides. In Slack.",
    body: "Agents propose; they never decide. Priya reads the reasoning and approves without leaving Slack. Her name, the time and the reasoning go into a tamper-evident log.",
    window: "Slack · #compliance",
  },
  {
    time: "Next scan",
    actor: "Rule engine",
    title: "The issue closes itself.",
    body: "Arjun moves the replica. Nobody updates a spreadsheet. The next scan sees the region change, the check passes, the issue closes and the scores move.",
    window: "Home",
  },
  {
    time: "Three months later",
    actor: "Your auditor",
    title: "“What was true on 14 March?”",
    body: "Every fact is kept with its source and its date, so the answer is a lookup: what was known, what the status was, and who approved what.",
    window: "As of 14 March",
  },
];

const cell = "border-b border-[color:var(--hair)] px-4 py-2.5";
const small = "text-[11px] text-[color:var(--text-muted)]";

function Fact({ name, value, source, bad }: { name: string; value: string; source: string; bad?: boolean }) {
  return (
    <div className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 border-b border-[color:var(--hair)] py-2.5 last:border-0">
      <span className="font-mono text-[12.5px] text-[color:var(--text-dim)]">{name}</span>
      <span className="font-mono text-[12.5px]" style={{ color: bad ? "var(--high)" : "var(--text)" }}>{value}</span>
      <span className={`col-span-2 ${small}`}>{source}</span>
    </div>
  );
}

function Proposal({ agent, children }: { agent: string; children: ReactNode }) {
  return (
    <div className="rounded-lg border border-[color:var(--hair-strong)] bg-[color:var(--surface-2)] p-4">
      <p className="mb-2 flex items-center gap-1.5 text-[11px] uppercase tracking-[0.1em] text-[color:var(--text-muted)]">
        <AgentMark className="text-[color:var(--accent)]" />
        {agent} agent proposes
      </p>
      {children}
    </div>
  );
}

/** Counts from one whole number to another once, when it appears. */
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
    }, 130);
    return () => clearInterval(id);
  }, [from, to, reduced]);
  return <>{value}</>;
}

/** The Slack message, which is approved a moment after it appears. */
function SlackStage() {
  const reduced = useReducedMotion();
  const [approved, setApproved] = useState(Boolean(reduced));
  useEffect(() => {
    if (reduced) return;
    const id = setTimeout(() => setApproved(true), 1900);
    return () => clearTimeout(id);
  }, [reduced]);
  return (
    <div className="p-5">
      <div className="flex gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[color:var(--accent)]">
          <AgentMark className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[13px]">
            <span className="font-semibold text-[color:var(--text)]">Compli</span>
            <span className="ml-1.5 rounded bg-white/10 px-1 py-px text-[10px] text-[color:var(--text-muted)]">APP</span>
            <span className={`ml-2 ${small}`}>9:02 AM</span>
          </p>
          <div className="mt-2 border-l-2 border-[color:var(--med)] pl-3">
            <p className="text-[13.5px] font-medium text-[color:var(--text)]">Remediation agent needs a decision</p>
            <p className="mt-1 text-[13px] leading-relaxed text-[color:var(--text-dim)]">
              Move <code className="rounded bg-white/[0.07] px-1 font-mono text-[12px]">analytics-replica</code> from us-east-1 to ap-south-1. It holds
              personal data outside India, which contradicts Data Protection Policy §3.2.
            </p>
            <p className={`mt-2 ${small}`}>Affects DPDP Act, ISO 27001 and SOC 2 · 4 steps · high</p>
            <div className="mt-3 h-8">
              <AnimatePresence mode="wait" initial={false}>
                {approved ? (
                  <motion.p key="done" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }} className="flex items-center gap-2 pt-1.5 text-[13px] text-[color:var(--pass)]">
                    ✓ Approved by Priya Nair at 9:04 AM
                  </motion.p>
                ) : (
                  <motion.div key="buttons" exit={{ opacity: 0 }} className="flex gap-2">
                    <span className="rounded-md bg-[color:var(--pass)] px-3 py-1.5 text-[12px] font-semibold text-black">Approve</span>
                    <span className="rounded-md border border-[color:var(--hair-strong)] px-3 py-1.5 text-[12px] text-[color:var(--text-dim)]">Reject</span>
                    <span className="rounded-md border border-[color:var(--hair-strong)] px-3 py-1.5 text-[12px] text-[color:var(--text-dim)]">See why</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
      {approved && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.6 }} className="mt-6 rounded-lg border border-[color:var(--hair)] p-4">
          <p className={`mb-2 font-mono uppercase tracking-[0.1em] ${small}`}>Audit log</p>
          <p className="font-mono text-[12px] leading-relaxed text-[color:var(--text-dim)]">
            #48211 · approval.granted · Priya Nair · via Slack
            <br />
            <span className="text-[color:var(--text-muted)]">chained to #48210 · sha256 9f2c…41ab</span>
          </p>
        </motion.div>
      )}
    </div>
  );
}

/** The product screen that goes with step `index`. */
export function Stage({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <div className="text-[13px]">
          <div className={`grid grid-cols-[1.6fr_0.8fr_1fr_0.9fr] ${cell} ${small} uppercase tracking-[0.08em]`}>
            <span>Asset</span><span>Kind</span><span>Region</span><span>First seen</span>
          </div>
          {[
            ["customers-primary", "RDS", "ap-south-1", "14 months ago"],
            ["customer-exports", "S3", "ap-south-1", "9 months ago"],
            ["payments-ledger", "RDS", "ap-south-1", "14 months ago"],
            ["kyc-documents", "S3", "ap-south-1", "11 months ago"],
          ].map((r) => (
            <div key={r[0]} className={`grid grid-cols-[1.6fr_0.8fr_1fr_0.9fr] ${cell} text-[color:var(--text-dim)]`}>
              <span className="truncate font-mono text-[12.5px]">{r[0]}</span><span>{r[1]}</span><span className="font-mono text-[12.5px]">{r[2]}</span><span className="text-[color:var(--text-muted)]">{r[3]}</span>
            </div>
          ))}
          <motion.div
            initial={{ opacity: 0, backgroundColor: "rgba(125,211,252,0.18)" }}
            animate={{ opacity: 1, backgroundColor: "rgba(125,211,252,0.05)" }}
            transition={{ duration: 1.6, ease: EASE, delay: 0.35 }}
            className={`grid grid-cols-[1.6fr_0.8fr_1fr_0.9fr] ${cell} text-[color:var(--text)]`}
          >
            <span className="flex items-center gap-2 truncate font-mono text-[12.5px]">analytics-replica <span className="rounded-full bg-[color:var(--accent)] px-1.5 text-[10px] font-semibold text-black">new</span></span>
            <span>RDS</span><span className="font-mono text-[12.5px]">us-east-1</span><span>Just now</span>
          </motion.div>
          <p className={`px-4 py-3 ${small}`}>412 assets · last scan 02:10 · source: AWS, read-only role</p>
        </div>
      );
    case 1:
      return (
        <div className="p-5">
          <p className="mb-1 font-mono text-[13px] text-[color:var(--text)]">analytics-replica</p>
          <p className={`mb-3 ${small}`}>RDS instance · owner not set</p>
          <Fact name="region" value="us-east-1" source="AWS scan · today 02:10" />
          <Fact name="replica_of" value="customers-primary" source="AWS scan · today 02:10" />
          <Fact name="encrypted_at_rest" value="true" source="AWS scan · today 02:10" />
          <div className="mt-4">
            <Proposal agent="Discovery">
              <p className="text-[13.5px] text-[color:var(--text)]">Record <span className="font-mono text-[12.5px]">holds_personal_data = true</span></p>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-[color:var(--text-dim)]">
                It replicates customers-primary, which is classified as personal data (confirmed by Priya Nair, 3 February).
              </p>
              <div className="mt-3"><StatusPill status="pending" /></div>
            </Proposal>
          </div>
        </div>
      );
    case 2: {
      const chain: { kind: string; name: string; note: string; bad?: boolean }[] = [
        { kind: "Requirement", name: "DPDP Act §8(5) · Reasonable security safeguards", note: "also ISO 27001 A.5.34 and SOC 2 CC6.1" },
        { kind: "Control", name: "Personal data is stored only in approved locations", note: "shared by 3 frameworks" },
        { kind: "Rule", name: "From Data Protection Policy §3.2", note: "“All personal data is stored only within India.” Approved by Priya Nair" },
        { kind: "Asset", name: "analytics-replica", note: "RDS · holds personal data" },
        { kind: "Fact", name: "region = us-east-1", note: "AWS scan · today 02:10 · allowed: ap-south-1, ap-south-2", bad: true },
      ];
      return (
        <div className="p-5">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-[13.5px] font-medium text-[color:var(--text)]">Personal data outside India</p>
            <StatusPill status="fail" />
          </div>
          <ol>
            {chain.map((c, i) => (
              <motion.li key={c.kind} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, ease: EASE, delay: 0.2 + i * 0.16 }} className="relative flex gap-3 pb-3.5 last:pb-0">
                {i < chain.length - 1 && <span className="absolute left-[5px] top-4 h-full w-px bg-[color:var(--hair-strong)]" aria-hidden="true" />}
                <span className="relative mt-1.5 h-[11px] w-[11px] shrink-0 rounded-full border-2 bg-[color:var(--surface)]" style={{ borderColor: c.bad ? "var(--high)" : "var(--hair-strong)" }} aria-hidden="true" />
                <div className="min-w-0">
                  <p className={`font-mono uppercase tracking-[0.1em] ${small}`}>{c.kind}</p>
                  <p className="text-[13px]" style={{ color: c.bad ? "var(--high)" : "var(--text)" }}>{c.name}</p>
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
            <p className="text-[14px] font-medium text-[color:var(--text)]">Move analytics-replica to ap-south-1</p>
            <ol className="mt-3 space-y-2.5">
              {[
                ["Create a replica of customers-primary in ap-south-1", "Keeps the dashboard working during the move."],
                ["Point the analytics dashboard at the new replica", "One connection string, in the dashboard's config."],
                ["Delete the us-east-1 replica and its snapshots", "Snapshots hold the same personal data."],
                ["Restrict replica creation to approved regions", "Stops this happening again."],
              ].map(([step, why], i) => (
                <motion.li key={step} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: EASE, delay: 0.25 + i * 0.18 }} className="flex gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[color:var(--hair-strong)] font-mono text-[10px] text-[color:var(--text-dim)]">{i + 1}</span>
                  <div>
                    <p className="text-[13px] text-[color:var(--text)]">{step}</p>
                    <p className={small}>{why}</p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </Proposal>
          <p className={`mt-4 flex items-center gap-2 ${small}`}>
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true"><path d="M4.5 7V5a3.5 3.5 0 0 1 7 0v2M3.5 7h9v6.5h-9z" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg>
            Sent to the model as <span className="font-mono">db-7 in account-2</span>. Real names never left your tenant.
          </p>
        </div>
      );
    case 4:
      return <SlackStage />;
    case 5:
      return (
        <div className="p-5">
          <div className="grid grid-cols-3 gap-3">
            {[["DPDP Act", 61, 68], ["ISO 27001", 52, 57], ["SOC 2", 49, 52]].map(([name, from, to]) => (
              <div key={name} className="rounded-lg border border-[color:var(--hair)] bg-[color:var(--surface-2)] p-3.5">
                <p className="text-[12px] text-[color:var(--text-dim)]">{name}</p>
                <p className="mt-1 text-2xl font-semibold tabular-nums text-[color:var(--text)]"><CountTo from={from as number} to={to as number} />%</p>
                <p className="text-[11px] text-[color:var(--pass)]">↑ {(to as number) - (from as number)} points</p>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-lg border border-[color:var(--hair)]">
            {[
              ["good", "Issue closed: Personal data outside India", "Closed by the rule engine. No one marked it done."],
              ["good", "analytics-replica · region is now ap-south-1", "AWS scan · 16 March 02:10"],
              ["neutral", "us-east-1 replica and 3 snapshots no longer exist", "AWS scan · 16 March 02:10"],
            ].map(([tone, text, sub], i) => (
              <motion.div key={text} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE, delay: 0.5 + i * 0.2 }} className="flex gap-2.5 border-b border-[color:var(--hair)] px-4 py-3 last:border-0">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: tone === "good" ? "var(--pass)" : "var(--text-muted)" }} aria-hidden="true" />
                <div>
                  <p className="text-[13px] text-[color:var(--text)]">{text}</p>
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
          <div className="mb-4 flex items-center justify-between rounded-lg border border-[color:var(--hair-strong)] bg-[color:var(--surface-2)] px-4 py-2.5">
            <span className={small}>Showing your position as of</span>
            <span className="font-mono text-[13px] text-[color:var(--text)]">14 March, 23:59</span>
          </div>
          <div className="mb-3 flex items-center justify-between">
            <p className="text-[13.5px] text-[color:var(--text)]">DPDP Act §8(5)</p>
            <StatusPill status="fail" />
          </div>
          <Fact name="analytics-replica · region" value="us-east-1" source="AWS scan · 14 March 02:10" bad />
          <Fact name="issue" value="open since 11 March" source="Opened by the rule engine" />
          <Fact name="remediation" value="approved, in progress" source="Priya Nair · 11 March 09:04 · audit log #48211" />
          <Fact name="resolved" value="16 March" source="AWS scan · 16 March 02:10" />
          <p className={`mt-4 ${small}`}>Recorded at the time, not reconstructed. The same lookup works for any date.</p>
        </div>
      );
  }
}

function StageWindow({ index }: { index: number }) {
  return (
    <Window title={steps[index].window} right={<span className="font-mono">{steps[index].time}</span>}>
      <div className="min-h-[430px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={index} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35, ease: EASE }}>
            <Stage index={index} />
          </motion.div>
        </AnimatePresence>
      </div>
    </Window>
  );
}

/**
 * One finding, followed from the moment it appears to the day an auditor asks
 * about it. On wide screens the product screen stays in place while the steps
 * scroll past; on narrow screens each step carries its own screen.
 */
export function Scenario() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    // A step is active while it crosses the middle band of the screen.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.step));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    refs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="story" className="relative bg-[color:var(--bg)] px-6 py-28 text-[color:var(--text)]">
      <div className="mx-auto max-w-6xl">
        <Heading index="01" label="One finding, start to finish" title={<>A Tuesday night at <em>Acme Fintech.</em></>}>
          The clearest way to explain Compli is to follow one thing through it. Nobody was at their desk for the first four steps.
        </Heading>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <ol className="relative">
            <span className="absolute bottom-0 left-[5px] top-2 hidden w-px bg-[color:var(--hair)] lg:block" aria-hidden="true" />
            {steps.map((step, i) => (
              <li
                key={step.title}
                data-step={i}
                ref={(el) => { refs.current[i] = el; }}
                className="relative pb-16 transition-opacity duration-500 lg:flex lg:min-h-[52vh] lg:flex-col lg:justify-center lg:pb-0 lg:pl-10"
                style={{ opacity: active === i ? 1 : undefined }}
              >
                <span className="absolute left-0 top-1/2 hidden h-[11px] w-[11px] -translate-y-1/2 rounded-full border-2 transition-colors duration-500 lg:block" style={{ borderColor: active === i ? "var(--text)" : "var(--hair-strong)", background: active === i ? "var(--text)" : "var(--bg)" }} aria-hidden="true" />
                <div className={`transition-opacity duration-500 ${active === i ? "lg:opacity-100" : "lg:opacity-35"}`}>
                  <p className="mb-3 font-mono text-[12px] text-[color:var(--text-muted)]">
                    <span className="text-[color:var(--text)]">{step.time}</span> · {step.actor}
                  </p>
                  <h3 className="display text-3xl sm:text-4xl">{step.title}</h3>
                  <p className="mt-4 max-w-md leading-relaxed text-[color:var(--text-dim)]">{step.body}</p>
                </div>
                <div className="mt-6 lg:hidden">
                  <Window title={step.window} right={<span className="font-mono">{step.time}</span>}>
                    <Stage index={i} />
                  </Window>
                </div>
              </li>
            ))}
          </ol>

          <div className="hidden lg:block">
            <div className="sticky top-[calc(50vh-250px)]">
              <StageWindow index={active} />
              <div className="mt-4 flex gap-1.5">
                {steps.map((step, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => refs.current[i]?.scrollIntoView({ behavior: "smooth", block: "center" })}
                    aria-label={`Go to step ${i + 1}: ${step.title}`}
                    aria-current={i === active ? "step" : undefined}
                    className="group flex-1 cursor-pointer py-2"
                  >
                    <span className="block h-0.5 rounded-full transition-colors duration-500 group-hover:bg-[color:var(--text)]" style={{ background: i <= active ? "var(--text-dim)" : "var(--hair-strong)" }} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
