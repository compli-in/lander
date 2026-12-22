"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASE } from "./ui";

type Tone = "plain" | "flag" | "ok";

interface Card {
  kind: string;
  title: string;
  sub: string;
  tone?: Tone;
}

/** Each question is answered by a short chain of proof: columns read left to right, cards in a column sit side by side in meaning. */
export const questions: { ask: string; answer: string; columns: Card[][] }[] = [
  {
    ask: "Why is DPDP §8(5) failing?",
    answer: "Because analytics-replica sits in us-east-1, and your own policy says personal data stays in India.",
    columns: [
      [{ kind: "Law", title: "DPDP Act", sub: "§8(5) Safeguards" }],
      [{ kind: "Control", title: "Approved regions", sub: "Shared by 3 frameworks" }],
      [{ kind: "Your policy", title: "India only", sub: "Policy §3.2" }],
      [{ kind: "System", title: "analytics-replica", sub: "us-east-1", tone: "flag" }],
    ],
  },
  {
    ask: "What does this one database affect?",
    answer: "One database, one control, three frameworks. Fix it once and all three move.",
    columns: [
      [{ kind: "System", title: "analytics-replica", sub: "us-east-1", tone: "flag" }],
      [{ kind: "Control", title: "Approved regions", sub: "One shared control" }],
      [
        { kind: "Framework", title: "DPDP Act", sub: "§8(5)" },
        { kind: "Framework", title: "ISO 27001", sub: "A.5.34" },
        { kind: "Framework", title: "SOC 2", sub: "CC6.1" },
      ],
    ],
  },
  {
    ask: "What depends on Priya?",
    answer: "She attested the incident response plan and owns two data stores.",
    columns: [
      [{ kind: "Person", title: "Priya Nair", sub: "DPO, approver" }],
      [
        { kind: "Attested", title: "Incident response plan", sub: "Renews annually", tone: "ok" },
        { kind: "Owns", title: "customers-primary", sub: "ap-south-1", tone: "ok" },
        { kind: "Owns", title: "kyc-documents", sub: "ap-south-1", tone: "ok" },
      ],
    ],
  },
];

const TONE: Record<Tone, { card: string; kind: string; sub: string }> = {
  plain: { card: "bg-white text-[#111113]", kind: "text-[#343438]", sub: "text-[#343438]" },
  ok: { card: "bg-white text-[#111113]", kind: "text-[#343438]", sub: "text-[#343438]" },
  flag: { card: "bg-[#111113] text-[#faf6ef]", kind: "text-[#dce7ef]", sub: "text-[#dce7ef]" },
};

function Arrow() {
  return (
    <svg viewBox="0 0 40 24" className="h-6 w-10 shrink-0 rotate-90 self-center lg:rotate-0" aria-hidden="true">
      <path d="M2 12h32M26 4l9 8-9 8" fill="none" stroke="#111113" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Pick a question, see the chain of proof behind the answer. Light, brand-styled, and readable at a glance. */
export function GraphExplorer() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const question = questions[active];
  let order = 0;

  return (
    <div className="rounded-lg bg-[#dce7ef] p-5 sm:p-8 lg:p-10">
      <div role="tablist" aria-label="Questions you can ask" className="flex flex-wrap gap-2">
        {questions.map((q, i) => (
          <button
            key={q.ask}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={`min-h-[44px] rounded-md px-4 text-left text-[15px] font-bold transition ${
              i === active ? "bg-[#111113] text-[#faf6ef]" : "bg-white text-[#111113] hover:bg-[#faf6ef]"
            }`}
          >
            {q.ask}
          </button>
        ))}
      </div>

      <div key={active} className="mt-8 flex flex-col items-stretch gap-3 lg:mt-10 lg:flex-row lg:items-center lg:gap-4">
        {question.columns.map((column, ci) => (
          <div key={ci} className="contents">
            {ci > 0 && <Arrow />}
            <div className="flex min-w-0 flex-1 flex-col gap-3">
              {column.map((card) => {
                const tone = TONE[card.tone ?? "plain"];
                const delay = reduced ? 0 : 0.07 * order++;
                return (
                  <motion.div
                    key={card.title}
                    initial={reduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: EASE, delay }}
                    className={`rounded-md p-5 ${tone.card}`}
                  >
                    <p className={`flex items-center gap-2 text-[13px] ${tone.kind}`}>
                      {card.kind}
                      {card.tone === "flag" && <span className="h-2.5 w-2.5 rounded-full bg-[#ff6900]" aria-hidden="true" />}
                      {card.tone === "ok" && (
                        <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true">
                          <circle cx="8" cy="8" r="8" fill="#111113" />
                          <path d="M4.500 8.300l2.300 2.300 4.700-5.100" fill="none" stroke="#faf6ef" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </p>
                    <p className="mt-1 break-words text-[20px] font-bold leading-[1.15] tracking-[-0.015em] sm:text-[22px]">{card.title}</p>
                    <p className={`mt-1 text-[14px] ${tone.sub}`}>{card.sub}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <p role="status" className="mt-8 max-w-3xl text-[22px] font-bold leading-[1.2] tracking-[-0.015em] text-[#111113] sm:text-[28px] lg:mt-10">
        {question.answer}
      </p>
    </div>
  );
}
