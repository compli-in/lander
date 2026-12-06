"use client";

import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASE } from "./ui";

const W = 1100;
const H = 520;

interface Named {
  id: string;
  label: string;
  x: number;
  y: number;
}

/** The nodes the three questions travel through. Everything else is the rest of the company. */
const NAMED: Named[] = [
  { id: "dpdp", label: "DPDP Act", x: 110, y: 130 },
  { id: "certin", label: "CERT-In", x: 96, y: 222 },
  { id: "iso", label: "ISO 27001", x: 118, y: 316 },
  { id: "soc2", label: "SOC 2", x: 104, y: 412 },
  { id: "r85", label: "§8(5) Safeguards", x: 312, y: 128 },
  { id: "cert6", label: "6-hour reporting", x: 300, y: 212 },
  { id: "a534", label: "A.5.34 Privacy", x: 322, y: 318 },
  { id: "cc61", label: "CC6.1 Access", x: 306, y: 408 },
  { id: "ir", label: "Incident response", x: 512, y: 176 },
  { id: "loc", label: "Approved data locations", x: 500, y: 268 },
  { id: "own", label: "Asset ownership", x: 516, y: 372 },
  { id: "irr", label: "IR plan attested", x: 706, y: 150 },
  { id: "pol", label: "Policy §3.2 · India only", x: 694, y: 262 },
  { id: "ownr", label: "Every store has an owner", x: 708, y: 384 },
  { id: "priya", label: "Priya Nair · DPO", x: 944, y: 122 },
  { id: "replica", label: "analytics-replica", x: 916, y: 256 },
  { id: "primary", label: "customers-primary", x: 898, y: 346 },
  { id: "kyc", label: "kyc-documents", x: 950, y: 424 },
];

const COLUMNS = [
  { x: 105, title: "Regulations" },
  { x: 310, title: "Requirements" },
  { x: 508, title: "Controls" },
  { x: 702, title: "Rules" },
  { x: 925, title: "Systems, people, proof" },
];

export const questions: { ask: string; answer: string; edges: [string, string][] }[] = [
  {
    ask: "Why is DPDP §8(5) failing?",
    answer: "Because analytics-replica sits in us-east-1, and your own policy says personal data stays in India.",
    edges: [["dpdp", "r85"], ["r85", "loc"], ["loc", "pol"], ["pol", "replica"]],
  },
  {
    ask: "What does this one database affect?",
    answer: "One database, one control, three frameworks. Fix it once and all three move.",
    edges: [["replica", "pol"], ["pol", "loc"], ["loc", "r85"], ["loc", "a534"], ["loc", "cc61"], ["r85", "dpdp"], ["a534", "iso"], ["cc61", "soc2"]],
  },
  {
    ask: "What depends on Priya?",
    answer: "She attested the incident response plan and owns two data stores. If she moves on, Compli knows exactly what needs a new owner.",
    edges: [["priya", "irr"], ["irr", "ir"], ["ir", "cert6"], ["cert6", "certin"], ["priya", "primary"], ["priya", "kyc"], ["primary", "ownr"], ["kyc", "ownr"], ["ownr", "own"]],
  },
];

/** Small repeatable random generator, so the background graph is the same on server and client. */
function seeded(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function curve(a: { x: number; y: number }, b: { x: number; y: number }): string {
  const mx = (a.x + b.x) / 2;
  return `M ${a.x} ${a.y} C ${mx} ${a.y}, ${mx} ${b.y}, ${b.x} ${b.y}`;
}

const byId = Object.fromEntries(NAMED.map((n) => [n.id, n]));

/**
 * The knowledge graph, with three questions a compliance lead actually asks.
 * Choosing a question draws its answer as a path through the graph.
 */
export function GraphExplorer() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);

  // The unnamed rest of the graph: a few dozen nodes per column, each tied to its nearest neighbours in the next column.
  const background = useMemo(() => {
    const rand = seeded(7);
    const counts = [5, 20, 16, 15, 24];
    const cols = counts.map((count, c) =>
      Array.from({ length: count }, () => ({
        x: Number((COLUMNS[c].x + (rand() - 0.5) * 120).toFixed(1)),
        y: Number((70 + rand() * (H - 150)).toFixed(1)),
        r: Number((1.2 + rand() * 1.6).toFixed(1)),
      }))
    );
    const edges: string[] = [];
    for (let c = 0; c < cols.length - 1; c++) {
      for (const node of cols[c + 1]) {
        const nearest = [...cols[c]].sort((p, q) => Math.abs(p.y - node.y) - Math.abs(q.y - node.y)).slice(0, c === 0 ? 1 : 2);
        nearest.forEach((n) => edges.push(curve(n, node)));
      }
    }
    return { nodes: cols.flat(), edges };
  }, []);

  const question = questions[active];
  const lit = new Set(question.edges.flat());

  return (
    <div className="window">
      <div className="flex flex-wrap gap-2 border-b border-[color:var(--hair)] p-3" role="tablist" aria-label="Questions to ask the graph">
        {questions.map((q, i) => (
          <button
            key={q.ask}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={`rounded-full px-4 py-2 text-sm transition-colors duration-300 ${
              i === active ? "bg-[color:var(--text)] text-[color:var(--bg)]" : "text-[color:var(--text-dim)] hover:bg-white/[0.06] hover:text-[color:var(--text)]"
            }`}
          >
            {q.ask}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${H}`} className="block w-full min-w-[760px]" role="img" aria-label={`${question.ask} ${question.answer}`}>
          {background.edges.map((d, i) => (
            <path key={i} d={d} fill="none" stroke="#fff" strokeOpacity="0.07" />
          ))}
          {background.nodes.map((n, i) => (
            <circle key={i} cx={n.x} cy={n.y} r={n.r} fill="#fff" fillOpacity="0.3" />
          ))}

          {COLUMNS.map((c) => (
            <text key={c.title} x={c.x} y={H - 24} textAnchor="middle" fontSize="10.5" letterSpacing="1.4" className="fill-[color:var(--text-muted)] font-mono">
              {c.title.toUpperCase()}
            </text>
          ))}

          {/* The answer, drawn edge by edge. */}
          <g key={active}>
            {question.edges.map(([from, to], i) => (
              <motion.path
                key={`${from}-${to}`}
                d={curve(byId[from], byId[to])}
                fill="none"
                stroke="var(--accent)"
                strokeWidth="1.5"
                strokeLinecap="round"
                initial={reduced ? false : { pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.7, ease: EASE, delay: 0.15 + i * 0.16 }}
              />
            ))}
          </g>

          {NAMED.map((n) => {
            const on = lit.has(n.id);
            return (
              <g key={n.id} style={{ transition: "opacity 500ms" }} opacity={on ? 1 : 0.42}>
                <circle cx={n.x} cy={n.y} r={on ? 5 : 3.2} fill={on ? "var(--accent)" : "#fff"} style={{ transition: "r 400ms" }} />
                {on && <circle cx={n.x} cy={n.y} r="10" fill="none" stroke="var(--accent)" strokeOpacity="0.35" />}
                <text
                  x={n.x}
                  y={n.y - 14}
                  textAnchor="middle"
                  fontSize={on ? 13 : 11.5}
                  fontWeight={on ? 500 : 400}
                  fill={on ? "#ededed" : "#8a8a92"}
                  stroke="#111113"
                  strokeWidth="5"
                  paintOrder="stroke"
                >
                  {n.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <motion.p key={active} initial={reduced ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE, delay: 0.5 }} className="border-t border-[color:var(--hair)] px-5 py-4 text-[15px] text-[color:var(--text)]" role="status">
        {question.answer}
      </motion.p>
    </div>
  );
}
