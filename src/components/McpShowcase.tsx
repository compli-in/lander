"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { EASE } from "./ui";

const MCP_TOOLS = [
  "list_frameworks",
  "list_requirements",
  "why_requirement",
  "search_assets",
  "get_asset",
  "asset_impact",
  "list_issues",
  "list_people",
  "person_responsibilities",
  "company_as_of",
];

const EXAMPLES = [
  {
    tool: "why_requirement",
    args: '{ code: "DPDP-8(5)" }',
    lines: [
      { k: "status", v: "FAIL", bad: true },
      { k: "rule", v: "Policy §3.2 · Personal data stays in India" },
      { k: "asset", v: "analytics-replica (region: us-east-1)" },
      { k: "source", v: "AWS scan · 02:10 · read-only" },
    ],
  },
  {
    tool: "asset_impact",
    args: '{ name: "analytics-replica" }',
    lines: [
      { k: "frameworks", v: "DPDP Act · ISO 27001 · SOC 2" },
      { k: "controls", v: "1 shared control failing", bad: true },
      { k: "owner", v: "Priya Nair (DPO)" },
    ],
  },
  {
    tool: "company_as_of",
    args: '{ date: "2026-03-14" }',
    lines: [
      { k: "DPDP-8(5)", v: "FAIL (open since 11 Mar)", bad: true },
      { k: "approval", v: "Priya Nair · audit log #48211" },
      { k: "resolved", v: "2026-03-16 · ap-south-1" },
    ],
  },
];

/** Compact animated dark MCP terminal showing real read-only tools from the Compli MCP server. */
export function McpShowcase() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setActive((a) => (a + 1) % EXAMPLES.length), 3400);
    return () => clearInterval(id);
  }, [reduced]);

  const ex = EXAMPLES[active];

  return (
    <div id="mcp" className="mt-12 scroll-mt-24 grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
      <div>
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[color:var(--accent)]">
          03.1 / MCP Server
        </p>
        <h3 className="display mt-2 text-2xl text-[color:var(--text)] sm:text-3xl">
          Ask from Claude or Cursor <em>with read-only access</em>
        </h3>
        <p className="mt-3 text-[14.5px] leading-relaxed text-[color:var(--text-dim)]">
          There are 10 read-only tools, scoped to the signed-in user, so no assistant can approve or change anything.
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {MCP_TOOLS.map((t) => {
            const isHot = t === ex.tool;
            return (
              <button
                key={t}
                type="button"
                onClick={() => {
                  const idx = EXAMPLES.findIndex((e) => e.tool === t);
                  if (idx !== -1) setActive(idx);
                }}
                className={`rounded-md border px-2 py-1 font-mono text-[11px] transition-colors ${
                  isHot
                    ? "border-[#c5d3de] bg-[#dce7ef] text-[#111113] font-medium"
                    : "border-[color:var(--border)] bg-white text-[color:var(--text-muted)]"
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative">
        <div
          className="pointer-events-none absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-tr from-[#dce7ef]/15 via-transparent to-violet-400/10 blur-2xl"
          aria-hidden="true"
        />
        <div className="bezel">
        <div className="dark-panel window">
          <div className="flex h-10 items-center justify-between border-b border-[color:var(--hair)] bg-[#0c0c0f] px-4">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
              <span className="font-mono text-[11.5px] text-[color:var(--text-dim)]">compli · mcp</span>
            </div>
            <div className="flex gap-1">
              {EXAMPLES.map((e, i) => (
                <button
                  key={e.tool}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`rounded px-2 py-0.5 font-mono text-[10.5px] transition-colors ${
                    i === active ? "bg-white/15 text-white" : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  {e.tool.split("_")[0]}
                </button>
              ))}
            </div>
          </div>

          <div className="min-h-[188px] overflow-x-auto bg-[#0f0f12] p-4 font-mono text-[12px] sm:p-5 sm:text-[12.5px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={reduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.25, ease: EASE }}
              >
                <p className="text-zinc-400">
                  <span className="text-[#dce7ef]">›</span> call{" "}
                  <span className="text-white font-medium">{ex.tool}</span>
                  <span className="text-zinc-500">({ex.args})</span>
                </p>
                <div className="mt-4 space-y-2 border-l border-white/10 pl-4">
                  {ex.lines.map((line, i) => (
                    <motion.p
                      key={line.k}
                      initial={reduced ? false : { opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.25, delay: 0.08 + i * 0.08 }}
                      className="flex flex-wrap gap-x-2"
                    >
                      <span className="text-zinc-500">{line.k}:</span>
                      <span style={{ color: line.bad ? "var(--high)" : "var(--text)" }}>{line.v}</span>
                    </motion.p>
                  ))}
                </div>
                <p className="mt-4 inline-flex items-center gap-1.5 text-[11px] text-emerald-400">
                  <span>✓</span> readOnlyHint: true
                  <span className="caret ml-1 inline-block h-3 w-1.5 bg-zinc-500" aria-hidden="true" />
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
