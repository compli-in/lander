"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASE } from "./ui";

interface Hop {
  kind: string;
  title: string;
  sub?: string;
  fail?: boolean;
}

/** Each question is answered by a trail: the hops read top to bottom, ending at the fact that explains it. */
export const questions: { ask: string; answer: string; trail: Hop[] }[] = [
  {
    ask: "Why are we failing the DPDP Act?",
    answer: "Because one database is in the US, and your own policy says customer data stays in India.",
    trail: [
      { kind: "THE LAW", title: "Keep customer data safe", sub: "DPDP Act §8(5)" },
      { kind: "THE CHECK", title: "Data stays in approved places", sub: "also counts for ISO 27001, SOC 2" },
      { kind: "YOUR POLICY", title: "“Customer data stays in India.”" },
      { kind: "WHAT WE FOUND", title: "One database is in the US", sub: "analytics-replica · us-east-1", fail: true },
    ],
  },
  {
    ask: "What does this one database affect?",
    answer: "This one database affects three standards, so fixing it once improves all three.",
    trail: [
      { kind: "THE DATABASE", title: "One database is in the US", sub: "analytics-replica · us-east-1", fail: true },
      { kind: "THE CHECK", title: "Data stays in approved places" },
      { kind: "STANDARD", title: "DPDP Act", sub: "§8(5)" },
      { kind: "STANDARD", title: "ISO 27001", sub: "A.5.34" },
      { kind: "STANDARD", title: "SOC 2", sub: "CC6.1" },
    ],
  },
  {
    ask: "What is Priya responsible for?",
    answer: "She signed off the incident plan and owns two databases, so if she leaves Compli knows what needs a new owner.",
    trail: [
      { kind: "PERSON", title: "Priya Nair", sub: "Data protection officer" },
      { kind: "SIGNED OFF", title: "Incident response plan", sub: "renews every year" },
      { kind: "OWNS", title: "customers-primary", sub: "ap-south-1 · RDS" },
      { kind: "OWNS", title: "kyc-documents", sub: "ap-south-1 · S3" },
    ],
  },
];

/** Ask why, get the trail: pick a question, read the hops, land on the answer. */
export function GraphExplorer() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const question = questions[active];

  return (
    <div className="grid gap-8 rounded-2xl bg-[#e9e6fb] p-6 sm:p-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
      <div className="flex flex-col">
        <h3 className="text-[28px] font-medium leading-[1.1] tracking-[-0.03em] sm:text-[34px]">Ask why and see the proof</h3>
        <div role="tablist" aria-label="Questions you can ask" className="mt-5 flex flex-col items-start gap-2">
          {questions.map((q, i) => (
            <button
              key={q.ask}
              type="button"
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={`min-h-[44px] rounded-lg px-3.5 text-left font-mono text-[14px] transition ${
                i === active ? "bg-[#15140f] text-[#f5f2ea]" : "border border-[#15140f]/25 text-[#15140f] hover:border-[#15140f]"
              }`}
            >
              {q.ask}
            </button>
          ))}
        </div>
        <p role="status" className="mt-8 text-[20px] font-medium leading-[1.25] tracking-[-0.015em] lg:mt-auto lg:pt-8 sm:text-[24px]">
          {question.answer}
        </p>
      </div>

      <div key={active} className="flex flex-col">
        {question.trail.map((hop, i) => (
          <motion.div
            key={hop.title}
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EASE, delay: reduced ? 0 : i * 0.07 }}
          >
            {i > 0 && <div className={`ml-7 h-[18px] w-px ${hop.fail ? "bg-[#c4321a]" : "bg-[#15140f]"}`} aria-hidden="true" />}
            <div className={`rounded-[10px] border px-4 py-3 ${hop.fail ? "border-[#c4321a] bg-[#fff3ee]" : "border-[#d6cebf] bg-[#fffdf8]"}`}>
              <p className={`font-mono text-[12px] ${hop.fail ? "text-[#a32812]" : "text-[#5c5850]"}`}>{hop.kind}</p>
              <p className="mt-0.5 text-[17px] font-medium">{hop.title}</p>
              {hop.sub && <p className={`font-mono text-[13px] ${hop.fail ? "text-[#a32812]" : "text-[#5c5850]"}`}>{hop.sub}</p>}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
