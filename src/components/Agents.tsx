import { Heading, Reveal } from "./ui";
import { McpShowcase } from "./McpShowcase";

export const agents = [
  {
    name: "Scanner",
    short: "Scans your tools",
    initial: "S",
    gradient: "from-[#343438] to-[#111113]",
    does: "Runs read-only scans on connect and schedule.",
    last: "412 assets scanned · 3 facts changed",
    auto: true,
  },
  {
    name: "Discovery",
    short: "Spots personal data",
    initial: "D",
    gradient: "from-pink-400 to-rose-500",
    does: "Flags new stores likely holding personal data.",
    last: "analytics-replica → proposed: personal data",
    auto: false,
  },
  {
    name: "Remediation",
    short: "Drafts the fix",
    initial: "R",
    gradient: "from-emerald-400 to-emerald-600",
    does: "Drafts step-by-step fixes with reasoning.",
    last: "4-step fix drafted for region drift",
    auto: false,
  },
  {
    name: "Policy",
    short: "Turns policy into checks",
    initial: "P",
    gradient: "from-violet-400 to-violet-600",
    does: "Finds checkable sentences in your policies.",
    last: "6 checks extracted from Retention Policy v3",
    auto: false,
  },
  {
    name: "Evidence",
    short: "Chases expiring proof",
    initial: "E",
    gradient: "from-amber-400 to-amber-500",
    does: "Chases owners before evidence expires.",
    last: "Q3 access review due in 9 days",
    auto: false,
  },
];

const GUARANTEES = ["Typed actions only", "Identifiers masked", "Bring your own model", "Read-only MCP server"];

const ICONS: Record<string, string> = {
  Scanner: "M12 3a9 9 0 1 0 9 9M12 7a5 5 0 1 0 5 5M12 12l7-7",
  Discovery: "M10.5 17a6.5 6.5 0 1 1 0-13 6.5 6.5 0 0 1 0 13ZM15.5 15.5 21 21",
  Remediation: "M14.5 6.5a4 4 0 0 0-5.3 5.3L3.5 17.5l3 3 5.700-5.700a4 4 0 0 0 5.3-5.3l-2.800 2.800-2.200-.600-.600-2.200 2.600-3Z",
  Policy: "M7 3h7l4 4v14H7V3ZM14 3v4h4M10 12h5M10 16h5",
  Evidence: "M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M4 7h16v13H4V7ZM9 13l2 2 4-4",
};

/** The five agents: gradient avatars, scannable rows, guarantees, and live MCP terminal. */
export function Agents() {
  return (
    <section id="agents" className="relative border-b border-[#e5dfd7] bg-[#faf6ef] px-4 py-18 text-[#111113] sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <Heading index="03" label="The agents" title={<>Five agents collect and draft, <em>and a named person decides</em></>}>
          Only the Scanner runs by itself, and it only reads.
        </Heading>

        <Reveal>
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
            {agents.map((agent) => (
              <li key={agent.name} className="flex min-h-[190px] flex-col rounded-lg border border-[#e5dfd7] bg-white p-5">
                <span className="flex h-12 w-12 items-center justify-center rounded-md bg-[#dce7ef]" aria-hidden="true">
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="#111113" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d={ICONS[agent.name]} />
                  </svg>
                </span>
                <h3 className="mt-4 text-[17px] font-bold tracking-[-0.01em] text-[#111113]">{agent.name}</h3>
                <p className="mt-1 flex-1 text-[14px] leading-snug text-[#343438]">{agent.short}</p>
                <p className="mt-4 flex items-center gap-1.5 text-[12.5px] font-bold text-[#343438]">
                  <span className={`h-2 w-2 rounded-full ${agent.auto ? "bg-emerald-600 breathe" : "bg-[#8ea4b5]"}`} aria-hidden="true" />
                  {agent.auto ? "Runs by itself" : "Proposes"}
                </p>
              </li>
            ))}
            <li className="col-span-2 flex min-h-[190px] flex-col rounded-lg bg-[#111113] p-5 text-[#faf6ef] md:col-span-1">
              <span className="flex h-12 w-12 items-center justify-center rounded-md bg-[#ff6900]" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="#111113" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.500l4.500 4.500L19 7" />
                </svg>
              </span>
              <h3 className="mt-4 text-[17px] font-bold tracking-[-0.01em]">You</h3>
              <p className="mt-1 flex-1 text-[14px] leading-snug text-[#dce7ef]">Approve or reject</p>
              <p className="mt-4 text-[12.5px] font-bold">Decides</p>
            </li>
          </ul>
        </Reveal>

        <Reveal>
          <ul className="mt-3 flex flex-wrap gap-2">
            {GUARANTEES.map((g) => (
              <li key={g} className="rounded-md bg-[#dce7ef] px-3.5 py-2 text-[14px] font-bold text-[#111113]">{g}</li>
            ))}
          </ul>
        </Reveal>

        <Reveal>
          <McpShowcase />
        </Reveal>
      </div>
    </section>
  );
}
