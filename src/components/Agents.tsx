import { Heading, Reveal } from "./ui";
import { McpShowcase } from "./McpShowcase";

export const agents = [
  {
    name: "Scanner",
    initial: "S",
    gradient: "from-[#8f8cf5] to-[#3a36db]",
    does: "Runs read-only scans on connect and schedule.",
    last: "412 assets scanned · 3 facts changed",
    auto: true,
  },
  {
    name: "Discovery",
    initial: "D",
    gradient: "from-pink-400 to-rose-500",
    does: "Flags new stores likely holding personal data.",
    last: "analytics-replica → proposed: personal data",
    auto: false,
  },
  {
    name: "Remediation",
    initial: "R",
    gradient: "from-emerald-400 to-emerald-600",
    does: "Drafts step-by-step fixes with reasoning.",
    last: "4-step fix drafted for region drift",
    auto: false,
  },
  {
    name: "Policy",
    initial: "P",
    gradient: "from-violet-400 to-violet-600",
    does: "Finds checkable sentences in your policies.",
    last: "6 checks extracted from Retention Policy v3",
    auto: false,
  },
  {
    name: "Evidence",
    initial: "E",
    gradient: "from-amber-400 to-amber-500",
    does: "Chases owners before evidence expires.",
    last: "Q3 access review due in 9 days",
    auto: false,
  },
];

const GUARANTEES = [
  { code: "01 / TYPED", title: "Typed actions only", body: "Never free-form improvisation." },
  { code: "02 / MASKED", title: "Masked by default", body: "Ids replaced before model calls." },
  { code: "03 / MODELS", title: "Bring your model", body: "Hosted, self-hosted, or rules only." },
  { code: "04 / MCP", title: "MCP server", body: "Read-only access in Claude & Cursor." },
];

/** The five agents: gradient avatars, scannable rows, guarantees, and live MCP terminal. */
export function Agents() {
  return (
    <section id="agents" className="relative border-b border-[#d6cebf] bg-[#f5f2ea] px-4 py-18 text-[#15140f] sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <Heading index="03" label="The agents" title={<>Five agents. Always working. <em>Never deciding for you.</em></>}>
          Only the Scanner runs automatically. Everything else waits for a named person.
        </Heading>

        <Reveal>
          <ul className="divide-y divide-[#e4ddcf] overflow-hidden rounded-2xl border border-[#d6cebf] bg-white">
            {agents.map((agent) => (
              <li
                key={agent.name}
                className="group grid gap-x-6 gap-y-2.5 px-4 py-4 transition-colors hover:bg-[#fffdf8] sm:px-6 md:grid-cols-[180px_1fr_auto] md:items-center"
              >
                <h3 className="flex items-center gap-3 text-[15.5px] font-medium tracking-tight text-[#15140f]">
                  <span
                    className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-gradient-to-br ${agent.gradient} text-[13px] font-bold text-white shadow-sm transition-transform group-hover:scale-105`}
                    aria-hidden="true"
                  >
                    {agent.initial}
                    {agent.auto && (
                      <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-400" />
                    )}
                  </span>
                  {agent.name}
                </h3>

                <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-3">
                  <p className="text-[14px] font-medium text-[#15140f] sm:text-[14.5px]">{agent.does}</p>
                  <p className="font-mono text-[11px] text-[#5c5850] sm:text-[11.5px]">{agent.last}</p>
                </div>

                <span
                  className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-medium ${
                    agent.auto
                      ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                      : "border-amber-200 bg-amber-50 text-amber-700"
                  }`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${agent.auto ? "bg-emerald-500 breathe" : "bg-amber-500"}`} aria-hidden="true" />
                  {agent.auto ? "auto scan" : "approval required"}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[#d6cebf] bg-[#d6cebf] lg:grid-cols-4">
          {GUARANTEES.map((g) => (
            <div key={g.title} className="bg-white/90 px-4 py-4 sm:px-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#3a36db]">{g.code}</p>
              <h3 className="mt-1.5 text-[14px] font-medium tracking-tight text-[#15140f] sm:text-[14.5px]">{g.title}</h3>
              <p className="mt-0.5 text-[12.5px] text-[#5c5850] sm:text-[13px]">{g.body}</p>
            </div>
          ))}
        </Reveal>

        <Reveal>
          <McpShowcase />
        </Reveal>
      </div>
    </section>
  );
}
